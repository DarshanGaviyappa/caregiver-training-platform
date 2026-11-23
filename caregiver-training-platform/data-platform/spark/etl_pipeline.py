
"""
Care Home Health — PySpark ETL Pipeline
Data Engineering Portfolio Project

Architecture:
  Raw Data (CSV/JSONL) → PySpark Transform → MongoDB Atlas

Steps:
  1. Extract raw data
  2. Clean & validate with Spark
  3. Apply data quality checks
  4. Model into star schema
  5. Load to MongoDB
  6. Generate data quality report
"""

import os
import json
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).parent.parent / ".env")

from pyspark.sql import SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import *
from pyspark.sql.window import Window
from pymongo import MongoClient
import dns.resolver
dns.resolver.default_resolver = dns.resolver.Resolver(configure=False)
dns.resolver.default_resolver.nameservers = ["8.8.8.8", "8.8.4.4"]

MONGODB_URI = os.getenv("MONGODB_URI")
RAW_DIR = str(Path(__file__).parent.parent / "raw_landing/2026-11-02")
EXPORTS_DIR = str(Path(__file__).parent.parent / "exports")

# ─────────────────────────────────────────────
# SPARK SESSION
# ─────────────────────────────────────────────
def create_spark_session():
    spark = SparkSession.builder \
        .appName("CareHomeHealth-ETL") \
        .config("spark.sql.shuffle.partitions", "4") \
        .config("spark.driver.memory", "2g") \
        .config("spark.sql.legacy.timeParserPolicy", "LEGACY") \
        .getOrCreate()
    spark.sparkContext.setLogLevel("ERROR")
    print("✅ Spark Session created")
    print(f"   Version: {spark.version}")
    return spark

# ─────────────────────────────────────────────
# EXTRACT
# ─────────────────────────────────────────────
def extract_patients(spark):
    print("\n📥 Extracting patients...")
    schema = StructType([
        StructField("patient_id", StringType()),
        StructField("first_name", StringType()),
        StructField("last_name", StringType()),
        StructField("dob", StringType()),
        StructField("gender", StringType()),
        StructField("phone", StringType()),
        StructField("email", StringType()),
        StructField("city", StringType()),
        StructField("state", StringType()),
        StructField("insurance", StringType()),
        StructField("caregiver_id", StringType()),
        StructField("enrolled_date", StringType()),
    ])
    df = spark.read.csv(f"{RAW_DIR}/patients.csv", header=True, schema=schema)
    print(f"   Raw records: {df.count()}")
    return df

def extract_vitals(spark):
    print("\n📥 Extracting vitals...")
    schema = StructType([
        StructField("reading_id", StringType()),
        StructField("patient_id", StringType()),
        StructField("recorded_ts", StringType()),
        StructField("systolic", StringType()),
        StructField("diastolic", StringType()),
        StructField("heart_rate", StringType()),
        StructField("temp_f", StringType()),
        StructField("glucose", StringType()),
        StructField("spo2", StringType()),
    ])
    df = spark.read.csv(f"{RAW_DIR}/vitals.csv", header=True, schema=schema)
    print(f"   Raw records: {df.count()}")
    return df

def extract_visits(spark):
    print("\n📥 Extracting visits...")
    df = spark.read.json(f"{RAW_DIR}/visits.jsonl")
    print(f"   Raw records: {df.count()}")
    return df

# ─────────────────────────────────────────────
# TRANSFORM — DATA QUALITY
# ─────────────────────────────────────────────
def run_data_quality_checks(df, name):
    total = df.count()
    print(f"\n🔍 Data Quality: {name} ({total} records)")
    report = {"table": name, "total_records": total, "checks": []}

    for col_name in df.columns:
        try:
            null_count = df.filter(F.col(col_name).isNull()).count()
        except Exception:
            null_count = 0
        null_pct = round(null_count / total * 100, 1) if total > 0 else 0
        status = "✅" if null_pct < 10 else "⚠️" if null_pct < 30 else "❌"
        print(f"   {status} {col_name}: {null_pct}% null")
        report["checks"].append({
            "column": col_name,
            "null_count": null_count,
            "null_pct": null_pct,
            "status": "pass" if null_pct < 10 else "warn" if null_pct < 30 else "fail"
        })

    dup_count = total - df.dropDuplicates().count()
    print(f"   📋 Duplicates: {dup_count}")
    report["duplicate_count"] = dup_count
    report["checked_at"] = datetime.utcnow().isoformat()
    return report

# ─────────────────────────────────────────────
# TRANSFORM — PATIENTS
# ─────────────────────────────────────────────
def transform_patients(df):
    print("\n⚙️  Transforming patients...")

    df = df.dropDuplicates(["patient_id"])
    df = df.filter(F.col("patient_id").isNotNull())

    # Clean names
    df = df.withColumn("first_name", F.initcap(F.trim(F.col("first_name"))))
    df = df.withColumn("last_name", F.initcap(F.trim(F.col("last_name"))))
    df = df.withColumn("full_name", F.concat_ws(" ", F.col("first_name"), F.col("last_name")))

    # Clean gender
    df = df.withColumn("gender", F.when(
        F.lower(F.trim(F.col("gender"))).isin("f","female"), "Female"
    ).when(
        F.lower(F.trim(F.col("gender"))).isin("m","male"), "Male"
    ).when(
        F.lower(F.trim(F.col("gender"))) == "other", "Other"
    ).otherwise("Unknown"))

    # Clean state
    df = df.withColumn("state", F.upper(F.trim(F.col("state"))))

    # Clean insurance
    df = df.withColumn("insurance", F.trim(F.col("insurance")))

    # Add processing metadata
    df = df.withColumn("etl_pipeline", F.lit("pyspark_v1"))
    df = df.withColumn("etl_processed_at", F.lit(datetime.utcnow().isoformat()))
    df = df.withColumn("batch_date", F.lit("2026-11-02"))

    count = df.count()
    print(f"   ✅ Clean records: {count}")
    return df

# ─────────────────────────────────────────────
# TRANSFORM — VITALS
# ─────────────────────────────────────────────
def transform_vitals(df):
    print("\n⚙️  Transforming vitals...")

    df = df.dropDuplicates(["reading_id"])
    df = df.filter(F.col("reading_id").isNotNull() & F.col("patient_id").isNotNull())

    # Cast to numeric - clean N/A and empty strings first then cast
    for _col in ["systolic","diastolic","heart_rate","temp_f","glucose","spo2"]:
        df = df.withColumn(_col,
            F.when(
                F.trim(F.col(_col)).isin("", "N/A", "NA", "null", "None"), None
            ).otherwise(F.trim(F.col(_col)).cast(DoubleType()))
        )

    # Remove outliers (clinical ranges)
    df = df.withColumn("systolic", F.when(
        (F.col("systolic") >= 60) & (F.col("systolic") <= 250), F.col("systolic")
    ).otherwise(None))
    df = df.withColumn("heart_rate", F.when(
        (F.col("heart_rate") >= 30) & (F.col("heart_rate") <= 200), F.col("heart_rate")
    ).otherwise(None))
    df = df.withColumn("spo2", F.when(
        (F.col("spo2") >= 70) & (F.col("spo2") <= 100), F.col("spo2")
    ).otherwise(None))
    df = df.withColumn("glucose", F.when(
        (F.col("glucose") >= 40) & (F.col("glucose") <= 600), F.col("glucose")
    ).otherwise(None))

    # Compute risk flags
    df = df.withColumn("risk_flags", (
        F.when(F.col("systolic") >= 140, 1).otherwise(0) +
        F.when(F.col("diastolic") >= 90, 1).otherwise(0) +
        F.when(F.col("heart_rate") >= 100, 1).otherwise(0) +
        F.when(F.col("spo2") < 92, 1).otherwise(0) +
        F.when(F.col("glucose") >= 180, 1).otherwise(0)
    ))

    # Add data quality score per record
    df = df.withColumn("data_quality_score", (
        F.when(F.col("systolic").isNotNull(), 20).otherwise(0) +
        F.when(F.col("diastolic").isNotNull(), 20).otherwise(0) +
        F.when(F.col("heart_rate").isNotNull(), 20).otherwise(0) +
        F.when(F.col("spo2").isNotNull(), 20).otherwise(0) +
        F.when(F.col("glucose").isNotNull(), 20).otherwise(0)
    ))

    df = df.withColumn("etl_pipeline", F.lit("pyspark_v1"))
    df = df.withColumn("etl_processed_at", F.lit(datetime.utcnow().isoformat()))
    df = df.withColumn("batch_date", F.lit("2026-11-02"))

    count = df.count()
    print(f"   ✅ Clean records: {count}")
    return df

# ─────────────────────────────────────────────
# TRANSFORM — VISITS
# ─────────────────────────────────────────────
def transform_visits(df):
    print("\n⚙️  Transforming visits...")

    df = df.dropDuplicates(["visit_id"])
    df = df.filter(F.col("visit_id").isNotNull() & F.col("patient_id").isNotNull())

    # Normalize status
    df = df.withColumn("status", F.when(
        F.lower(F.trim(F.col("status"))).isin("completed","complete"), "Completed"
    ).when(
        F.lower(F.trim(F.col("status"))).isin("missed","miss"), "Missed"
    ).when(
        F.lower(F.trim(F.col("status"))).isin("cancelled","canceled"), "Cancelled"
    ).otherwise(F.col("status")))

    # Flag completed visits
    df = df.withColumn("is_completed", F.when(F.col("status") == "Completed", 1).otherwise(0))
    df = df.withColumn("is_missed", F.when(F.col("status") == "Missed", 1).otherwise(0))

    df = df.withColumn("etl_pipeline", F.lit("pyspark_v1"))
    df = df.withColumn("etl_processed_at", F.lit(datetime.utcnow().isoformat()))
    df = df.withColumn("batch_date", F.lit("2026-11-02"))

    count = df.count()
    print(f"   ✅ Clean records: {count}")
    return df

# ─────────────────────────────────────────────
# STAR SCHEMA — AGGREGATIONS
# ─────────────────────────────────────────────
def build_patient_vitals_fact(vitals_df):
    """Fact table: daily patient vitals aggregated"""
    print("\n🌟 Building patient_vitals_fact (Star Schema)...")

    fact = vitals_df.groupBy("patient_id", "batch_date").agg(
        F.count("reading_id").alias("reading_count"),
        F.round(F.avg("systolic"), 1).alias("avg_systolic"),
        F.round(F.avg("diastolic"), 1).alias("avg_diastolic"),
        F.round(F.avg("heart_rate"), 1).alias("avg_heart_rate"),
        F.round(F.avg("temp_f"), 1).alias("avg_temp_f"),
        F.round(F.avg("glucose"), 1).alias("avg_glucose"),
        F.round(F.avg("spo2"), 1).alias("avg_spo2"),
        F.max("systolic").alias("max_systolic"),
        F.min("spo2").alias("min_spo2"),
        F.sum("risk_flags").alias("total_risk_flags"),
        F.round(F.avg("data_quality_score"), 1).alias("avg_quality_score"),
    )

    # Add risk level
    fact = fact.withColumn("risk_level", F.when(
        F.col("total_risk_flags") >= 8, "Critical"
    ).when(
        F.col("total_risk_flags") >= 5, "High"
    ).when(
        F.col("total_risk_flags") >= 2, "Medium"
    ).otherwise("Low"))

    count = fact.count()
    print(f"   ✅ Fact records: {count}")
    return fact

def build_caregiver_performance_fact(visits_df):
    """Fact table: caregiver performance metrics"""
    print("\n🌟 Building caregiver_performance_fact...")

    fact = visits_df.groupBy("caregiver_id", "batch_date").agg(
        F.count("visit_id").alias("total_visits"),
        F.sum("is_completed").alias("completed_visits"),
        F.sum("is_missed").alias("missed_visits"),
        F.countDistinct("patient_id").alias("unique_patients"),
        F.round(F.avg("duration_min"), 1).alias("avg_duration_min"),
    )

    fact = fact.withColumn("completion_rate",
        F.round(F.col("completed_visits") / F.col("total_visits") * 100, 1)
    )

    fact = fact.withColumn("performance_tier", F.when(
        F.col("completion_rate") >= 90, "Excellent"
    ).when(
        F.col("completion_rate") >= 75, "Good"
    ).when(
        F.col("completion_rate") >= 60, "Fair"
    ).otherwise("Needs Improvement"))

    count = fact.count()
    print(f"   ✅ Fact records: {count}")
    return fact

def build_dim_patient(patients_df):
    """Dimension table: patient demographics"""
    print("\n🌟 Building dim_patient...")
    dim = patients_df.select(
        "patient_id", "full_name", "gender",
        "city", "state", "insurance", "caregiver_id",
        "enrolled_date", "batch_date"
    )
    count = dim.count()
    print(f"   ✅ Dimension records: {count}")
    return dim

# ─────────────────────────────────────────────
# LOAD TO MONGODB
# ─────────────────────────────────────────────
def load_to_mongodb(df, collection_name):
    print(f"\n📤 Loading {collection_name} to MongoDB...")
    client = MongoClient(MONGODB_URI)
    db = client["caregiver_training"]
    col = db[collection_name]

    records = [row.asDict() for row in df.collect()]

    # Convert None values
    for rec in records:
        for k, v in rec.items():
            if v is None:
                rec[k] = None

    if records:
        col.drop()
        col.insert_many(records)
        print(f"   ✅ Loaded {len(records)} records to {collection_name}")
    return len(records)

# ─────────────────────────────────────────────
# DATA PROFILING REPORT
# ─────────────────────────────────────────────
def generate_profiling_report(spark, vitals_df, visits_df, patients_df):
    print("\n📊 Generating Data Profiling Report...")

    report = {
        "generated_at": datetime.utcnow().isoformat(),
        "pipeline": "PySpark ETL v1",
        "datasets": {}
    }

    # Vitals statistics
    vitals_stats = vitals_df.select(
        F.count("reading_id").alias("total"),
        F.round(F.avg("systolic"),1).alias("avg_systolic"),
        F.round(F.avg("heart_rate"),1).alias("avg_heart_rate"),
        F.round(F.avg("spo2"),1).alias("avg_spo2"),
        F.round(F.avg("glucose"),1).alias("avg_glucose"),
        F.sum(F.when(F.col("risk_flags") > 0, 1).otherwise(0)).alias("records_with_risk"),
        F.round(F.avg("data_quality_score"),1).alias("avg_quality_score"),
    ).first()

    report["datasets"]["vitals"] = {
        "total_records": vitals_stats["total"],
        "avg_systolic": vitals_stats["avg_systolic"],
        "avg_heart_rate": vitals_stats["avg_heart_rate"],
        "avg_spo2": vitals_stats["avg_spo2"],
        "avg_glucose": vitals_stats["avg_glucose"],
        "records_with_risk": vitals_stats["records_with_risk"],
        "avg_quality_score": vitals_stats["avg_quality_score"],
    }

    # Visits statistics
    visits_stats = visits_df.select(
        F.count("visit_id").alias("total"),
        F.sum("is_completed").alias("completed"),
        F.sum("is_missed").alias("missed"),
        F.countDistinct("caregiver_id").alias("caregivers"),
        F.countDistinct("patient_id").alias("patients"),
    ).first()

    report["datasets"]["visits"] = {
        "total_records": visits_stats["total"],
        "completed": visits_stats["completed"],
        "missed": visits_stats["missed"],
        "completion_rate": round(visits_stats["completed"] / visits_stats["total"] * 100, 1),
        "unique_caregivers": visits_stats["caregivers"],
        "unique_patients": visits_stats["patients"],
    }

    # Patients statistics
    gender_dist = patients_df.groupBy("gender").count().collect()
    insurance_dist = patients_df.groupBy("insurance").count().orderBy(F.desc("count")).limit(5).collect()
    state_dist = patients_df.groupBy("state").count().orderBy(F.desc("count")).collect()

    report["datasets"]["patients"] = {
        "total_records": patients_df.count(),
        "gender_distribution": {r["gender"]: r["count"] for r in gender_dist},
        "top_insurance": {r["insurance"]: r["count"] for r in insurance_dist},
        "state_distribution": {r["state"]: r["count"] for r in state_dist},
    }

    # Save report
    report_path = Path(__file__).parent.parent / "exports/data_profiling_report.json"
    with open(report_path, "w") as f:
        json.dump(report, f, indent=2)
    print(f"   ✅ Report saved to {report_path}")

    # Print summary
    print("\n" + "="*50)
    print("  DATA PROFILING SUMMARY")
    print("="*50)
    print(f"  Vitals:   {report['datasets']['vitals']['total_records']:,} records")
    print(f"  Visits:   {report['datasets']['visits']['total_records']:,} records")
    print(f"  Patients: {report['datasets']['patients']['total_records']:,} records")
    print(f"  Visit completion rate: {report['datasets']['visits']['completion_rate']}%")
    print(f"  Avg data quality score: {report['datasets']['vitals']['avg_quality_score']}/100")
    print("="*50)

    return report

# ─────────────────────────────────────────────
# MAIN PIPELINE
# ─────────────────────────────────────────────
def main():
    start = datetime.now()
    print("="*55)
    print("  Care Home Health — PySpark Data Pipeline")
    print(f"  Started: {start.strftime('%Y-%m-%d %H:%M:%S')}")
    print("="*55)

    spark = create_spark_session()

    # EXTRACT
    raw_patients = extract_patients(spark)
    raw_vitals = extract_vitals(spark)
    raw_visits = extract_visits(spark)

    # DATA QUALITY CHECKS
    dq_reports = []
    dq_reports.append(run_data_quality_checks(raw_patients, "patients"))
    dq_reports.append(run_data_quality_checks(raw_vitals, "vitals"))
    dq_reports.append(run_data_quality_checks(raw_visits, "visits"))

    # TRANSFORM
    clean_patients = transform_patients(raw_patients)
    clean_vitals = transform_vitals(raw_vitals)
    clean_visits = transform_visits(raw_visits)

    # STAR SCHEMA
    fact_vitals = build_patient_vitals_fact(clean_vitals)
    fact_caregiver = build_caregiver_performance_fact(clean_visits)
    dim_patient = build_dim_patient(clean_patients)

    # DATA PROFILING
    generate_profiling_report(spark, clean_vitals, clean_visits, clean_patients)

    # LOAD
    print("\n📤 Loading to MongoDB Atlas...")
    load_to_mongodb(clean_patients, "spark_patients")
    load_to_mongodb(clean_vitals, "spark_vitals")
    load_to_mongodb(clean_visits, "spark_visits")
    load_to_mongodb(fact_vitals, "fact_patient_vitals")
    load_to_mongodb(fact_caregiver, "fact_caregiver_performance")
    load_to_mongodb(dim_patient, "dim_patient")

    # Save DQ report
    dq_path = Path(__file__).parent.parent / "exports/data_quality_report.json"
    with open(dq_path, "w") as f:
        json.dump(dq_reports, f, indent=2)
    print(f"\n✅ Data quality report saved to {dq_path}")

    end = datetime.now()
    duration = (end - start).seconds
    print("\n" + "="*55)
    print(f"  ✅ PySpark Pipeline Complete!")
    print(f"  Duration: {duration} seconds")
    print(f"  Collections created: 6")
    print("="*55)

    spark.stop()

if __name__ == "__main__":
    main()
