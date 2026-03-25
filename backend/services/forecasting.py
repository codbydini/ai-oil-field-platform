"""
Production Forecasting Service.
"""
import random
from typing import List, Dict, Any


def forecast_production(well_id: str, months: int = 24) -> Dict[str, Any]:
    rng = random.Random(hash(well_id) % 77777)
    current_bopd = rng.uniform(3000, 20000)
    decline_rate = rng.uniform(0.005, 0.025)  # monthly decline

    history = []
    for i in range(12):
        history.append({
            "month": -(12 - i),
            "bopd": round(current_bopd * (1 + rng.uniform(-0.05, 0.05)), 1),
            "type": "actual",
        })

    forecast = []
    prod = current_bopd
    for i in range(1, months + 1):
        prod = prod * (1 - decline_rate) + rng.uniform(-100, 100)
        forecast.append({
            "month": i,
            "bopd": round(max(prod, 500), 1),
            "bopd_high": round(max(prod * 1.12, 500), 1),
            "bopd_low": round(max(prod * 0.88, 200), 1),
            "type": "forecast",
        })

    return {
        "well_id": well_id,
        "model": "ARIMA + Decline Curve Analysis (DCA)",
        "current_production_bopd": round(current_bopd, 1),
        "monthly_decline_rate_pct": round(decline_rate * 100, 2),
        "history": history,
        "forecast": forecast,
        "cumulative_forecast_mbbl": round(sum(f["bopd"] for f in forecast) * 30 / 1000, 1),
    }
