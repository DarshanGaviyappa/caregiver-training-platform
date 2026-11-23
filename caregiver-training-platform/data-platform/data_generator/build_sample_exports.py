"""
Pandas "twin" of the PySpark medallion pipeline, for demos WITHOUT Spark/Databricks.

It applies the same cleaning rules (Silver) and the same business logic (Gold) as
pipelines/02_silver_transform.py and pipelines/03_gold_build.py, then writes the three
serving datasets as JSON into  data-platform/exports/ :

    patient_monitoring.json   <- same columns as view  serving.vw_patient_monitoring
    vitals_trend.json         <- same columns as view  serving.vw_vitals_trend (last 30 days)
    caregiver_workload.json   <- same columns as view  serving.vw_caregiver_workload

The Express backend reads these files when Databricks credentials are not configured.
When you run the real pipeline on Databricks, the backend queries the SQL views instead.

Usage:  python data_generator/build_sample_exports.py [--as-of 2026-11-02]
"""
import argparse
import json
import sys
from datetime import date, timedelta
from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import generate_raw_data as gen  # noqa: E402

RANGES = {"systolic": (60, 260), "diastolic": (30, 160), "heart_rate": (30, 220),
          "temp_f": (90, 108), "glucose": (30, 600), "spo2": (50, 100)}


# ----------------------------------------------------------------------------- SILVER
def silver_patients(df: pd.DataFrame, as_of: date) -> pd.DataFrame:
    df = df.drop_duplicates("patient_id", keep="last").copy()   # later (re-sent) record wins
    for c in ("first_name", "last_name", "city"):
        df[c] = df[c].str.strip().str.title()
    df["dob"] = pd.to_datetime(df["dob"].str.strip(), format="mixed", errors="coerce")
    g = df["gender"].fillna("").str.strip().str.lower()
    df["gender"] = np.select([g.isin(["f", "female"]), g.isin(["m", "male"]), g == ""],
                             ["Female", "Male", None], default="Other")
    df["state"] = df["state"].str.strip().str.upper()
    df["age"] = ((pd.Timestamp(as_of) - df["dob"]).dt.days // 365.25).astype("Int64")
    df["patient_name"] = df["first_name"] + " " + df["last_name"]
    return df


def silver_vitals(df: pd.DataFrame) -> pd.DataFrame:
    df = df.drop_duplicates("reading_id", keep="last").copy()
    df["recorded_ts"] = pd.to_datetime(df["recorded_ts"], format="mixed", errors="coerce")
    df = df.dropna(subset=["recorded_ts"])
    for c, (lo, hi) in RANGES.items():
        df[c] = pd.to_numeric(df[c], errors="coerce")
        df.loc[~df[c].between(lo, hi), c] = np.nan   # impossible values -> NULL
    df["reading_date"] = df["recorded_ts"].dt.date
    return df


def silver_visits(df: pd.DataFrame) -> pd.DataFrame:
    df = df.drop_duplicates("visit_id", keep="last").copy()
    s = df["status"].fillna("").str.strip().str.lower()
    df["status"] = np.select([s == "completed", s.isin(["missed", "no-show", "no show"]), s == "cancelled"],
                             ["Completed", "Missed", "Cancelled"], default="Unknown")
    df["visit_ts"] = pd.to_datetime(df["visit_ts"], errors="coerce")
    df["visit_date"] = df["visit_ts"].dt.date
    return df


# ----------------------------------------------------------------------------- GOLD
def gold_daily(v: pd.DataFrame) -> pd.DataFrame:
    g = v.groupby(["patient_id", "reading_date"])
    d = g.agg(readings=("reading_id", "count"),
              avg_systolic=("systolic", "mean"), avg_diastolic=("diastolic", "mean"),
              avg_heart_rate=("heart_rate", "mean"), avg_temp_f=("temp_f", "mean"),
              avg_glucose=("glucose", "mean"), avg_spo2=("spo2", "mean"),
              max_sys=("systolic", "max"), max_dia=("diastolic", "max"), max_hr=("heart_rate", "max"),
              min_spo2=("spo2", "min"), max_temp=("temp_f", "max"), max_glu=("glucose", "max")).reset_index()
    d["flag_hypertension"] = ((d.max_sys >= 140) | (d.max_dia >= 90)).astype(int)
    d["flag_tachycardia"] = (d.max_hr > 100).astype(int)
    d["flag_low_spo2"] = (d.min_spo2 < 92).astype(int)
    d["flag_fever"] = (d.max_temp >= 100.4).astype(int)
    d["flag_hyperglycemia"] = (d.max_glu > 180).astype(int)
    d["risk_flags"] = d[[c for c in d.columns if c.startswith("flag_")]].sum(axis=1)
    return d.drop(columns=["max_sys", "max_dia", "max_hr", "min_spo2", "max_temp", "max_glu"]).round(1)


def gold_caregivers(vis: pd.DataFrame, as_of: date) -> pd.DataFrame:
    w = vis[(vis.visit_date > as_of - timedelta(days=30)) & (vis.visit_date <= as_of)]
    g = w.groupby("caregiver_id")
    out = g.agg(patients_served_30d=("patient_id", "nunique"), visits_scheduled_30d=("visit_id", "count"),
                visits_completed_30d=("status", lambda s: int((s == "Completed").sum())),
                visits_missed_30d=("status", lambda s: int((s == "Missed").sum())),
                avg_visit_minutes=("duration_min", "mean")).reset_index()
    out["completion_rate_pct"] = (100 * out.visits_completed_30d / out.visits_scheduled_30d).round(1)
    out["avg_visit_minutes"] = out.avg_visit_minutes.round(1)
    return out


def gold_patient_360(p, daily, vis, as_of: date) -> pd.DataFrame:
    d7 = daily[(daily.reading_date > as_of - timedelta(days=7)) & (daily.reading_date <= as_of)]
    v7 = d7.groupby("patient_id").agg(
        avg_systolic_7d=("avg_systolic", "mean"), avg_diastolic_7d=("avg_diastolic", "mean"),
        avg_heart_rate_7d=("avg_heart_rate", "mean"), avg_spo2_7d=("avg_spo2", "mean"),
        avg_glucose_7d=("avg_glucose", "mean"), risk_points_7d=("risk_flags", "sum"),
        last_reading_date=("reading_date", "max")).reset_index().round(1)

    w = vis[(vis.visit_date > as_of - timedelta(days=30)) & (vis.visit_date <= as_of)].copy()
    w["done"] = w.status == "Completed"
    w["missed"] = w.status == "Missed"
    w["done_date"] = pd.to_datetime(w.visit_date).where(w.done)
    vv = w.groupby("patient_id").agg(visits_30d=("visit_id", "count"), completed_visits_30d=("done", "sum"),
                                     missed_visits_30d=("missed", "sum"),
                                     last_completed_visit_date=("done_date", "max")).reset_index()
    vv["last_completed_visit_date"] = vv["last_completed_visit_date"].dt.date

    out = (p[["patient_id", "patient_name", "age", "gender", "city", "state", "insurance", "caregiver_id"]]
           .merge(v7, on="patient_id", how="left").merge(vv, on="patient_id", how="left"))
    for c in ("risk_points_7d", "visits_30d", "completed_visits_30d", "missed_visits_30d"):
        out[c] = out[c].fillna(0).astype(int)
    out["days_since_last_visit"] = out.last_completed_visit_date.apply(
        lambda d: (as_of - d).days if pd.notna(d) else None)
    out["no_recent_vitals"] = out.last_reading_date.apply(
        lambda d: True if pd.isna(d) else (as_of - d).days > 3)
    out["risk_level"] = np.select([out.risk_points_7d >= 6, out.risk_points_7d >= 3], ["High", "Medium"], "Low")
    out["as_of_date"] = as_of
    return out.sort_values(["risk_points_7d", "missed_visits_30d"], ascending=False)


def to_json(df: pd.DataFrame, path: Path):
    df = df.copy()
    for c in df.columns:
        if df[c].map(lambda x: isinstance(x, (date, pd.Timestamp))).any():
            df[c] = df[c].map(lambda x: x.isoformat()[:10] if pd.notna(x) else None)
    df = df.astype(object).where(pd.notna(df), None)
    path.write_text(json.dumps(df.to_dict(orient="records"), default=lambda o: o.item() if hasattr(o, "item") else str(o)))
    print(f"  wrote {path.relative_to(ROOT)}  ({len(df)} rows)")


def main(as_of: date, patients: int, days: int):
    raw = ROOT / "raw_landing" / as_of.isoformat()
    if not raw.exists():                      # reuse raw files if Step 1 already created them
        gen.main(patients, days, as_of, seed=42)

    p = silver_patients(pd.read_csv(raw / "patients.csv", dtype=str, keep_default_na=False).replace("", np.nan), as_of)
    v = silver_vitals(pd.read_csv(raw / "vitals.csv", dtype=str, keep_default_na=False).replace("", np.nan))
    vis = silver_visits(pd.read_json(raw / "visits.jsonl", lines=True, dtype=False))

    daily = gold_daily(v)
    cg = gold_caregivers(vis, as_of)
    p360 = gold_patient_360(p, daily, vis, as_of)

    trend = daily[daily.reading_date > as_of - timedelta(days=30)].merge(
        p360[["patient_id", "patient_name"]], on="patient_id")
    trend = trend[["patient_id", "patient_name", "reading_date", "avg_systolic", "avg_diastolic",
                   "avg_heart_rate", "avg_temp_f", "avg_glucose", "avg_spo2", "risk_flags"]]

    out = ROOT / "exports"
    out.mkdir(exist_ok=True)
    print("Exports:")
    to_json(p360, out / "patient_monitoring.json")
    to_json(trend, out / "vitals_trend.json")
    to_json(cg, out / "caregiver_workload.json")
    print(p360.risk_level.value_counts().to_string())


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--as-of", type=date.fromisoformat, default=date.today())
    ap.add_argument("--patients", type=int, default=300)
    ap.add_argument("--days", type=int, default=60)
    a = ap.parse_args()
    main(a.as_of, a.patients, a.days)