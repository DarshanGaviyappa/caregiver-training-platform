
import os, json
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import numpy as np
from pymongo import MongoClient

import dns.resolver
dns.resolver.default_resolver = dns.resolver.Resolver(configure=False)
dns.resolver.default_resolver.nameservers = ["8.8.8.8", "8.8.4.4"]

load_dotenv(Path(__file__).parent.parent / ".env")
MONGODB_URI = os.getenv("MONGODB_URI")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

app = FastAPI(title="Care Home Health AI API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

def get_db():
    client = MongoClient(MONGODB_URI)
    return client["caregiver_training"]

# ─────────────────────────────────────────────
# HEALTH CHECK
# ─────────────────────────────────────────────
@app.get("/")
def root():
    return {"status": "ok", "message": "Care Home Health AI API", "timestamp": datetime.utcnow().isoformat()}

@app.get("/health")
def health():
    try:
        db = get_db()
        db.command("ping")
        counts = {
            "patients": db["patients"].count_documents({}),
            "vitals": db["vitals"].count_documents({}),
            "visits": db["visits"].count_documents({}),
        }
        return {"status": "healthy", "mongodb": "connected", "counts": counts}
    except Exception as e:
        return {"status": "unhealthy", "error": str(e)}

# ─────────────────────────────────────────────
# ANALYTICS ENDPOINTS
# ─────────────────────────────────────────────
@app.get("/api/analytics/summary")
def analytics_summary():
    db = get_db()
    total_patients = db["patients"].count_documents({})
    high_risk = db["patient_monitoring"].count_documents({"risk_level": "High"})
    medium_risk = db["patient_monitoring"].count_documents({"risk_level": "Medium"})
    low_risk = db["patient_monitoring"].count_documents({"risk_level": "Low"})
    total_visits = db["visits"].count_documents({})
    completed_visits = db["visits"].count_documents({"status": "Completed"})
    missed_visits = db["visits"].count_documents({"status": "Missed"})
    completion_rate = round((completed_visits / total_visits * 100), 1) if total_visits > 0 else 0
    return {
        "total_patients": total_patients,
        "risk_distribution": {"high": high_risk, "medium": medium_risk, "low": low_risk},
        "visit_stats": {
            "total": total_visits,
            "completed": completed_visits,
            "missed": missed_visits,
            "completion_rate": completion_rate
        }
    }

@app.get("/api/analytics/high-risk-patients")
def high_risk_patients(limit: int = 10):
    db = get_db()
    patients = list(db["patient_monitoring"].find(
        {"risk_level": "High"},
        {"_id": 0}
    ).sort("risk_points_7d", -1).limit(limit))
    return {"patients": patients, "count": len(patients)}

@app.get("/api/analytics/vitals-trend/{patient_id}")
def vitals_trend(patient_id: str):
    db = get_db()
    trend = list(db["vitals_trend"].find(
        {"patient_id": patient_id},
        {"_id": 0}
    ).sort("reading_date", 1).limit(30))
    if not trend:
        raise HTTPException(status_code=404, detail="No vitals data found")
    return {"patient_id": patient_id, "trend": trend}

@app.get("/api/analytics/caregiver-workload")
def caregiver_workload():
    db = get_db()
    workload = list(db["caregiver_workload"].find({}, {"_id": 0}).sort("total_visits", -1))
    return {"caregivers": workload}

@app.get("/api/analytics/insurance-distribution")
def insurance_distribution():
    db = get_db()
    pipeline = [
        {"$group": {"_id": "$insurance", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    result = list(db["patients"].aggregate(pipeline))
    return {"distribution": [{"insurance": r["_id"], "count": r["count"]} for r in result]}

@app.get("/api/analytics/visit-types")
def visit_types():
    db = get_db()
    pipeline = [
        {"$group": {"_id": "$visit_type", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    result = list(db["visits"].aggregate(pipeline))
    return {"visit_types": [{"type": r["_id"], "count": r["count"]} for r in result]}

# ─────────────────────────────────────────────
# ML PREDICTIONS
# ─────────────────────────────────────────────
class VitalsInput(BaseModel):
    systolic: float
    diastolic: float
    heart_rate: float
    temp_f: float
    glucose: float
    spo2: float
    age: Optional[float] = 80
    missed_visits_30d: Optional[int] = 0

@app.post("/api/predict/fall-risk")
def predict_fall_risk(data: VitalsInput):
    score = 0
    factors = []
    if data.systolic >= 160: score += 3; factors.append("Very high systolic BP")
    elif data.systolic >= 140: score += 2; factors.append("High systolic BP")
    if data.diastolic >= 100: score += 2; factors.append("High diastolic BP")
    elif data.diastolic >= 90: score += 1; factors.append("Elevated diastolic BP")
    if data.heart_rate >= 110: score += 2; factors.append("Tachycardia")
    elif data.heart_rate >= 100: score += 1; factors.append("Elevated heart rate")
    if data.spo2 < 90: score += 3; factors.append("Critical low oxygen")
    elif data.spo2 < 94: score += 2; factors.append("Low oxygen saturation")
    if data.glucose >= 250: score += 2; factors.append("Very high glucose")
    elif data.glucose >= 180: score += 1; factors.append("High glucose")
    if data.age >= 85: score += 2; factors.append("Advanced age (85+)")
    elif data.age >= 75: score += 1; factors.append("Elderly (75+)")
    if data.missed_visits_30d >= 3: score += 2; factors.append("Multiple missed visits")
    if data.temp_f >= 101: score += 1; factors.append("Elevated temperature")
    if score >= 7: risk_level = "Critical"
    elif score >= 5: risk_level = "High"
    elif score >= 3: risk_level = "Medium"
    else: risk_level = "Low"
    probability = min(0.95, score / 12.0)
    recommendations = []
    if risk_level in ("Critical", "High"):
        recommendations = [
            "Immediately notify supervisor and family",
            "Ensure non-slip footwear and clear pathways",
            "Consider bed alarm or fall mat",
            "Increase supervision frequency",
            "Document all mobility observations"
        ]
    elif risk_level == "Medium":
        recommendations = [
            "Monitor vitals more frequently",
            "Ensure assistive devices are accessible",
            "Keep pathways clear and well-lit",
            "Document any near-falls"
        ]
    else:
        recommendations = [
            "Continue standard monitoring",
            "Encourage regular movement",
            "Maintain current care plan"
        ]
    return {
        "risk_level": risk_level,
        "risk_score": score,
        "fall_probability": round(probability, 2),
        "risk_factors": factors,
        "recommendations": recommendations,
        "assessed_at": datetime.utcnow().isoformat()
    }

@app.post("/api/predict/medication-adherence")
def predict_medication_adherence(data: VitalsInput):
    score = 0
    factors = []
    if data.missed_visits_30d >= 5: score += 3; factors.append("5+ missed visits")
    elif data.missed_visits_30d >= 3: score += 2; factors.append("3+ missed visits")
    elif data.missed_visits_30d >= 1: score += 1; factors.append("Some missed visits")
    bp_controlled = data.systolic < 140 and data.diastolic < 90
    if not bp_controlled: score += 2; factors.append("Uncontrolled blood pressure")
    if data.glucose >= 200: score += 2; factors.append("Poor glucose control")
    elif data.glucose >= 160: score += 1; factors.append("Elevated glucose")
    if data.age >= 85: score += 1; factors.append("Advanced age")
    adherence_pct = max(20, 100 - (score * 12))
    if adherence_pct >= 80: status = "Good"
    elif adherence_pct >= 60: status = "Fair"
    else: status = "Poor"
    return {
        "adherence_status": status,
        "adherence_percentage": adherence_pct,
        "risk_factors": factors,
        "recommendations": [
            "Set medication reminders with alarms",
            "Use weekly pill organizer",
            "Document every medication administration",
            "Report refusals immediately to supervisor"
        ] if status != "Good" else ["Continue current medication schedule"],
        "assessed_at": datetime.utcnow().isoformat()
    }

@app.get("/api/predict/patient/{patient_id}")
def predict_for_patient(patient_id: str):
    db = get_db()
    monitoring = db["patient_monitoring"].find_one({"patient_id": patient_id}, {"_id": 0})
    if not monitoring:
        raise HTTPException(status_code=404, detail="Patient not found")
    vitals_input = VitalsInput(
        systolic=monitoring.get("avg_systolic_7d", 120),
        diastolic=monitoring.get("avg_diastolic_7d", 80),
        heart_rate=monitoring.get("avg_heart_rate_7d", 75),
        temp_f=98.6,
        glucose=monitoring.get("avg_glucose_7d", 100),
        spo2=monitoring.get("avg_spo2_7d", 97),
        age=monitoring.get("age", 80),
        missed_visits_30d=monitoring.get("missed_visits_30d", 0)
    )
    fall_risk = predict_fall_risk(vitals_input)
    med_adherence = predict_medication_adherence(vitals_input)
    return {
        "patient_id": patient_id,
        "patient_name": monitoring.get("patient_name"),
        "current_risk_level": monitoring.get("risk_level"),
        "fall_risk_prediction": fall_risk,
        "medication_adherence_prediction": med_adherence,
        "last_reading_date": monitoring.get("last_reading_date"),
        "days_since_last_visit": monitoring.get("days_since_last_visit")
    }

# ─────────────────────────────────────────────
# LLM CHATBOT
# ─────────────────────────────────────────────
class ChatMessage(BaseModel):
    message: str
    patient_id: Optional[str] = None

SYSTEM_PROMPT = """You are CareBot, an AI assistant for Care Home Health caregivers.
You help caregivers with:
- Understanding patient conditions (dementia, Parkinson's, stroke recovery)
- Documentation best practices using AxisCare
- Fall prevention and mobility assistance
- Medication reminders and safety
- Cultural sensitivity and U.S. caregiving standards
- Emotional support for both caregivers and patients

Always be compassionate, professional, and practical. Give specific, actionable advice.
Keep responses concise but complete. If a situation seems urgent or dangerous, always
advise contacting the supervisor immediately."""

@app.post("/api/chat")
def chat(msg: ChatMessage):
    if not GROQ_API_KEY or GROQ_API_KEY == "your_groq_api_key_here":
        return {
            "response": "CareBot is not configured yet. Please add your Groq API key to the .env file.",
            "note": "Get a free key at https://console.groq.com"
        }
    try:
        from groq import Groq
        client = Groq(api_key=GROQ_API_KEY)
        context = ""
        if msg.patient_id:
            db = get_db()
            patient = db["patient_monitoring"].find_one({"patient_id": msg.patient_id}, {"_id": 0})
            if patient:
                context = f"""
Current patient context:
- Patient: {patient.get("patient_name")}
- Age: {patient.get("age")}
- Risk Level: {patient.get("risk_level")}
- Avg BP (7d): {patient.get("avg_systolic_7d")}/{patient.get("avg_diastolic_7d")}
- Missed Visits (30d): {patient.get("missed_visits_30d")}
"""
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT + context},
            {"role": "user", "content": msg.message}
        ]
        response = client.chat.completions.create(
            model="qwen/qwen3.8-27b",
            messages=messages,
            max_tokens=500,
            temperature=0.7
        )
        return {
            "response": response.choices[0].message.content,
            "model": "qwen/qwen3.8-27b",
            "patient_context": bool(context)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/patients")
def get_patients(limit: int = 20, risk_level: Optional[str] = None):
    db = get_db()
    query = {}
    if risk_level:
        query["risk_level"] = risk_level
    patients = list(db["patient_monitoring"].find(query, {"_id": 0})
                   .sort("risk_points_7d", -1).limit(limit))
    return {"patients": patients, "count": len(patients)}

@app.get("/api/patients/{patient_id}")
def get_patient(patient_id: str):
    db = get_db()
    patient = db["patient_monitoring"].find_one({"patient_id": patient_id}, {"_id": 0})
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient
