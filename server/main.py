from fastapi import FastAPI, Query
from pydantic import BaseModel, Field
from typing import List, Optional
import numpy as np

from pyod.models.ecod import ECOD
from pyod.models.iforest import IForest

app = FastAPI(title="PyOD Health Anomaly API")

class Row(BaseModel):
    timestamp: str
    hr: float
    temp: float
    spo2: float

class AnalyzeRequest(BaseModel):
    rows: List[Row] = Field(default_factory=list)

@app.post("/api/analyze")
def analyze(req: AnalyzeRequest, k: float = Query(2.5), ecod: bool = Query(True), iforest: bool = Query(True)):
    if not req.rows:
        return {"error": "no rows"}

    X = np.array([[r.hr, r.temp, r.spo2] for r in req.rows], dtype=float)

    scores = []
    out = {}

    if ecod:
        m1 = ECOD()
        m1.fit(X)
        scores.append(m1.decision_scores_)

    if iforest:
        m2 = IForest()
        m2.fit(X)
        scores.append(m2.decision_scores_)

    if not scores:
        return {"error": "no model selected"}

    S = np.vstack(scores).mean(axis=0)
    mean = float(S.mean())
    std = float(S.std(ddof=0))
    thr = mean + k * std
    alert = (S > thr)

    points = []
    for i, r in enumerate(req.rows):
        points.append({
            "timestamp": r.timestamp,
            "hr": r.hr,
            "temp": r.temp,
            "spo2": r.spo2,
            "risk": float(S[i]),
            "alert": bool(alert[i]),
        })

    return {
        "threshold": thr,
        "alerts": int(alert.sum()),
        "latest_alert": bool(alert[-1]),
        "points": points
    }

@app.get("/api/health")
def health():
    return {"ok": True}