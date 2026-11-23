"""
Generates a realistic, intentionally MESSY raw dataset (synthetic, no real patient data).
Outputs to ./raw_landing/<batch_date>/ : patients.csv, visits.jsonl, vitals.csv
"""
import argparse
import csv
import json
import random
from datetime import date, datetime, timedelta
from pathlib import Path

FIRST = ["Maria", "John", "Priya", "Robert", "Linda", "Ahmed", "Susan", "Carlos", "Anita", "James",
         "Patricia", "Hiro", "Fatima", "Michael", "Elena", "David", "Rosa", "William", "Nina", "George"]
LAST = ["Smith", "Patel", "Garcia", "Johnson", "Nguyen", "Brown", "Davis", "Khan", "Lopez", "Wilson",
        "Shah", "Miller", "Chen", "Anderson", "Thomas", "Moore", "Jackson", "Martin", "Lee", "Walker"]
CITIES = [("Boston", "MA"), ("Quincy", "MA"), ("Worcester", "MA"), ("Providence", "RI"),
          ("Hartford", "CT"), ("Manchester", "NH")]
INSURANCE = ["Medicare", "Medicaid", "BlueCross", "Aetna", "Private Pay", "Tufts Health"]
VISIT_TYPES = ["Personal Care", "Medication Reminder", "Wellness Check", "Physical Therapy Assist", "Meal Prep"]
NOTES = ["Patient in good spirits", "complained of dizziness", "ate full breakfast", "refused medication",
         "slight swelling in ankles", "walked 10 min with walker", "", "family member present", "BP slightly high"]


def messy_date(d, rnd):
    return d.strftime(rnd.choice(["%Y-%m-%d", "%m/%d/%Y", "%d-%b-%Y"]))


def messy_phone(rnd):
    n = "".join(rnd.choice("0123456789") for _ in range(10))
    return rnd.choice([n, f"({n[:3]}) {n[3:6]}-{n[6:]}", f"{n[:3]}-{n[3:6]}-{n[6:]}", f"+1{n}", ""])


def messy_name(s, rnd):
    return rnd.choice([s, s.upper(), s.lower(), f"  {s} "])


def main(n_patients, days, batch_date, seed):
    rnd = random.Random(seed)
    out = Path("raw_landing") / batch_date.isoformat()
    out.mkdir(parents=True, exist_ok=True)
    caregivers = [f"CG{str(i).zfill(3)}" for i in range(1, 13)]

    patients = []
    for i in range(1, n_patients + 1):
        city, st = rnd.choice(CITIES)
        first, last = rnd.choice(FIRST), rnd.choice(LAST)
        dob = date(1925, 1, 1) + timedelta(days=rnd.randint(0, 365 * 25))
        patients.append({
            "patient_id": f"P{str(i).zfill(4)}",
            "first_name": messy_name(first, rnd),
            "last_name": messy_name(last, rnd),
            "dob": messy_date(dob, rnd),
            "gender": rnd.choice(["F", "M", "female", "Male", "f", "m", "", "Other"]),
            "phone": messy_phone(rnd),
            "email": rnd.choice([f"{first}.{last}@example.com".upper(),
                                 f"{first}.{last}@example.com".lower(), ""]),
            "city": city,
            "state": rnd.choice([st, st.lower()]),
            "insurance": rnd.choice(INSURANCE),
            "caregiver_id": rnd.choice(caregivers),
            "enrolled_date": messy_date(batch_date - timedelta(days=rnd.randint(30, 900)), rnd),
        })

    dups = [dict(p, phone=messy_phone(rnd)) for p in rnd.sample(patients, k=max(1, n_patients // 15))]
    with open(out / "patients.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(patients[0].keys()))
        w.writeheader()
        w.writerows(patients + dups)

    vitals_rows, visits_rows = [], []
    rid = vid = 0
    for p in patients:
        unwell = rnd.random() < 0.25
        base_sys = rnd.randint(125, 150) if unwell else rnd.randint(105, 132)
        base_hr = rnd.randint(88, 105) if unwell else rnd.randint(60, 85)
        for d in range(days):
            day = batch_date - timedelta(days=d)
            for _ in range(rnd.choice([0, 1, 1, 2])):
                rid += 1
                ts = datetime.combine(day, datetime.min.time()) + timedelta(
                    hours=rnd.randint(6, 21), minutes=rnd.randint(0, 59))
                sys_ = base_sys + rnd.randint(-10, 18)
                row = {
                    "reading_id": f"R{rid:07d}",
                    "patient_id": p["patient_id"],
                    "recorded_ts": rnd.choice([ts.strftime("%Y-%m-%d %H:%M:%S"), ts.strftime("%m/%d/%Y %H:%M")]),
                    "systolic": sys_,
                    "diastolic": int(sys_ * rnd.uniform(0.58, 0.68)),
                    "heart_rate": base_hr + rnd.randint(-8, 12),
                    "temp_f": round(rnd.gauss(100.6 if unwell and rnd.random() < .2 else 98.4, 0.5), 1),
                    "glucose": rnd.randint(85, 210 if unwell else 150),
                    "spo2": rnd.randint(88 if unwell else 93, 100),
                }
                r = rnd.random()  # inject data-quality problems
                if r < 0.02:
                    row["systolic"] = 999
                elif r < 0.04:
                    row["heart_rate"] = ""
                elif r < 0.05:
                    row["temp_f"] = "N/A"
                elif r < 0.06:
                    row["spo2"] = -1
                vitals_rows.append(row)

            if rnd.random() < 0.55:
                vid += 1
                vts = datetime.combine(day, datetime.min.time()) + timedelta(hours=rnd.randint(7, 18))
                visits_rows.append({
                    "visit_id": f"V{vid:07d}",
                    "patient_id": p["patient_id"],
                    "caregiver_id": p["caregiver_id"],
                    "visit_ts": vts.isoformat(),
                    "visit_type": rnd.choice(VISIT_TYPES),
                    "duration_min": rnd.choice([30, 45, 60, 90, 120, None]),
                    "status": rnd.choices(
                        ["Completed", "completed", "COMPLETED", "Missed", "missed", "Cancelled", "no-show"],
                        weights=[60, 15, 10, 5, 3, 4, 3])[0],
                    "notes": rnd.choice(NOTES),
                })

    with open(out / "vitals.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(vitals_rows[0].keys()))
        w.writeheader()
        w.writerows(vitals_rows)
    with open(out / "visits.jsonl", "w") as f:
        for v in visits_rows:
            f.write(json.dumps(v) + "\n")

    print(f"Wrote {len(patients) + len(dups)} patients, {len(visits_rows)} visits, "
          f"{len(vitals_rows)} vitals -> {out}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--patients", type=int, default=300)
    ap.add_argument("--days", type=int, default=60)
    ap.add_argument("--batch-date", type=date.fromisoformat, default=date.today())
    ap.add_argument("--seed", type=int, default=42)
    a = ap.parse_args()
    main(a.patients, a.days, a.batch_date, a.seed)
