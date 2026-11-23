import json, os
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv

env_path = Path(__file__).parent.parent / ".env"
load_dotenv(env_path)
MONGODB_URI = os.getenv("MONGODB_URI")
print(f"URI loaded: {bool(MONGODB_URI)}")
print(f"URI starts: {str(MONGODB_URI)[:40]}")

from pymongo import MongoClient, UpdateOne
import pandas as pd

RAW_DIR = Path(__file__).parent.parent / "raw_landing/2026-11-02"
EXPORTS_DIR = Path(__file__).parent.parent / "exports"

def get_db():
    client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=30000)
    client.admin.command("ping")
    print("MongoDB Atlas connected!")
    return client["caregiver_training"]

def clean_date(val):
    if not val or str(val).strip() == "": return None
    for fmt in ("%Y-%m-%d", "%m/%d/%Y", "%d-%b-%Y"):
        try: return datetime.strptime(str(val).strip(), fmt).strftime("%Y-%m-%d")
        except: continue
    return None

def clean_gender(val):
    if not val: return "Unknown"
    v = str(val).strip().lower()
    if v in ("f","female"): return "Female"
    if v in ("m","male"): return "Male"
    if v == "other": return "Other"
    return "Unknown"

def clean_numeric(val, lo=None, hi=None):
    try:
        f = float(val)
        if lo is not None and f < lo: return None
        if hi is not None and f > hi: return None
        return round(f, 1)
    except: return None

def clean_status(val):
    if not val: return "Unknown"
    v = str(val).strip().lower()
    if v in ("completed","complete"): return "Completed"
    if v in ("missed","miss"): return "Missed"
    if v in ("cancelled","canceled"): return "Cancelled"
    if v == "no-show": return "No-Show"
    return str(val).title()

def etl_patients(db):
    print("\n📋 Patients...")
    df = pd.read_csv(RAW_DIR / "patients.csv", dtype=str)
    df = df.drop_duplicates(subset=["patient_id"], keep="first")
    ops = []
    for _, r in df.iterrows():
        pid = str(r.get("patient_id","")).strip()
        if not pid: continue
        ops.append(UpdateOne({"patient_id": pid}, {"$set": {
            "patient_id": pid,
            "first_name": str(r.get("first_name","")).strip().title(),
            "last_name": str(r.get("last_name","")).strip().title(),
            "dob": clean_date(r.get("dob")),
            "gender": clean_gender(r.get("gender")),
            "city": str(r.get("city","")).strip(),
            "state": str(r.get("state","")).strip().upper(),
            "insurance": str(r.get("insurance","")).strip(),
            "caregiver_id": str(r.get("caregiver_id","")).strip(),
            "enrolled_date": clean_date(r.get("enrolled_date")),
            "etl_loaded_at": datetime.utcnow().isoformat(),
        }}, upsert=True))
    res = db["patients"].bulk_write(ops)
    print(f"   ✅ {res.upserted_count + res.modified_count}/{len(ops)}")

def etl_vitals(db):
    print("\n💓 Vitals...")
    df = pd.read_csv(RAW_DIR / "vitals.csv", dtype=str)
    ops, skip = [], 0
    for _, r in df.iterrows():
        rid = str(r.get("reading_id","")).strip()
        pid = str(r.get("patient_id","")).strip()
        if not rid or not pid: skip += 1; continue
        s = clean_numeric(r.get("systolic"),60,250)
        d = clean_numeric(r.get("diastolic"),40,160)
        h = clean_numeric(r.get("heart_rate"),30,200)
        t = clean_numeric(r.get("temp_f"),90,110)
        g = clean_numeric(r.get("glucose"),40,600)
        o = clean_numeric(r.get("spo2"),70,100)
        risk = sum([1 if s and s>=140 else 0, 1 if d and d>=90 else 0,
                    1 if h and h>=100 else 0, 1 if o and o<92 else 0,
                    1 if g and g>=180 else 0])
        ops.append(UpdateOne({"reading_id": rid}, {"$set": {
            "reading_id":rid,"patient_id":pid,
            "recorded_ts":str(r.get("recorded_ts","")).strip() or None,
            "systolic":s,"diastolic":d,"heart_rate":h,
            "temp_f":t,"glucose":g,"spo2":o,"risk_flags":risk,
            "etl_loaded_at":datetime.utcnow().isoformat(),
        }}, upsert=True))
    res = db["vitals"].bulk_write(ops)
    print(f"   ✅ {res.upserted_count + res.modified_count}/{len(ops)} | skipped:{skip}")

def etl_visits(db):
    print("\n🏥 Visits...")
    ops, skip = [], 0
    with open(RAW_DIR / "visits.jsonl") as f:
        for line in f:
            try: r = json.loads(line.strip())
            except: skip+=1; continue
            vid = str(r.get("visit_id","")).strip()
            pid = str(r.get("patient_id","")).strip()
            if not vid or not pid: skip+=1; continue
            try: dur = int(r["duration_min"]) if r.get("duration_min") is not None else None
            except: dur = None
            ops.append(UpdateOne({"visit_id":vid}, {"$set": {
                "visit_id":vid,"patient_id":pid,
                "caregiver_id":str(r.get("caregiver_id","")).strip(),
                "visit_ts":str(r.get("visit_ts","")).strip() or None,
                "visit_type":str(r.get("visit_type","")).strip(),
                "duration_min":dur,
                "status":clean_status(r.get("status")),
                "notes":str(r.get("notes","")).strip() or None,
                "etl_loaded_at":datetime.utcnow().isoformat(),
            }}, upsert=True))
    res = db["visits"].bulk_write(ops)
    print(f"   ✅ {res.upserted_count + res.modified_count}/{len(ops)} | skipped:{skip}")

def etl_export(db, fname, coll, keys):
    print(f"\n📊 {fname}...")
    path = EXPORTS_DIR / fname
    if not path.exists(): print(f"   ⚠️  Missing"); return
    with open(path) as f: data = json.load(f)
    if not isinstance(data, list): data = [data]
    ops = []
    for rec in data:
        if not all(rec.get(k) for k in keys): continue
        rec["etl_loaded_at"] = datetime.utcnow().isoformat()
        ops.append(UpdateOne({k:rec[k] for k in keys}, {"$set":rec}, upsert=True))
    if ops:
        res = db[coll].bulk_write(ops)
        print(f"   ✅ {res.upserted_count + res.modified_count}/{len(ops)}")

def create_indexes(db):
    print("\n🔧 Indexes...")
    db["patients"].create_index("patient_id", unique=True)
    db["vitals"].create_index("reading_id", unique=True)
    db["vitals"].create_index("patient_id")
    db["visits"].create_index("visit_id", unique=True)
    db["visits"].create_index([("patient_id",1),("status",1)])
    db["patient_monitoring"].create_index("patient_id", unique=True)
    db["patient_monitoring"].create_index("risk_level")
    db["vitals_trend"].create_index([("patient_id",1),("reading_date",1)])
    db["caregiver_workload"].create_index("caregiver_id", unique=True)
    print("   ✅ Done")

def main():
    print("="*50)
    print("Care Home Health - ETL Pipeline")
    print("="*50)
    db = get_db()
    etl_patients(db)
    etl_vitals(db)
    etl_visits(db)
    etl_export(db,"patient_monitoring.json","patient_monitoring",["patient_id"])
    etl_export(db,"vitals_trend.json","vitals_trend",["patient_id","reading_date"])
    etl_export(db,"caregiver_workload.json","caregiver_workload",["caregiver_id"])
    create_indexes(db)
    print("\n✅ ETL Complete!")

if __name__ == "__main__":
    main()
