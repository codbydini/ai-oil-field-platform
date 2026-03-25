"""
FastAPI Router — Wells
"""
from fastapi import APIRouter, HTTPException, Query
from data.seed_data import WELLS
from services.forecasting import forecast_production
from services.ground_scanner import get_sensor_history

router = APIRouter(prefix="/api", tags=["wells"])


@router.get("/wells")
def get_wells(field_id: str = Query(None)):
    wells = [w for w in WELLS if field_id is None or w["field_id"] == field_id]
    return {"wells": wells, "total": len(wells)}


@router.get("/wells/{well_id}")
def get_well(well_id: str):
    well = next((w for w in WELLS if w["id"] == well_id), None)
    if not well:
        raise HTTPException(status_code=404, detail="Well not found")
    return well


@router.get("/forecast/{well_id}")
def get_forecast(well_id: str, months: int = Query(24)):
    well = next((w for w in WELLS if w["id"] == well_id), None)
    if not well:
        raise HTTPException(status_code=404, detail="Well not found")
    return forecast_production(well_id, months)


@router.get("/diagnosis/{well_id}")
def diagnose_well(well_id: str):
    well = next((w for w in WELLS if w["id"] == well_id), None)
    if not well:
        raise HTTPException(status_code=404, detail="Well not found")

    alerts = []
    if well["water_cut_pct"] > 30:
        alerts.append({"type": "WARNING", "code": "HIGH_WATER_CUT", "message": f"Water cut at {well['water_cut_pct']}% — above threshold 30%"})
    if well["pressure_psi"] < 6500:
        alerts.append({"type": "CRITICAL", "code": "LOW_PRESSURE", "message": f"Wellhead pressure {well['pressure_psi']} PSI — critically low"})
    if well["production_bopd"] < 4000 and well["status"] == "Producing":
        alerts.append({"type": "WARNING", "code": "DECLINING_PRODUCTION", "message": f"Production below 4000 BOPD — declining trend"})
    if well["health_score"] < 0.6:
        alerts.append({"type": "CRITICAL", "code": "LOW_HEALTH", "message": f"Well health score {well['health_score']} — intervention required"})

    sensor_history = get_sensor_history(well_id, 12)
    return {
        "well_id": well_id,
        "well_name": well["name"],
        "health_score": well["health_score"],
        "status": well["status"],
        "alerts": alerts,
        "known_issues": well["issues"],
        "sensor_history": sensor_history,
        "recommended_action": _recommend_action(well),
    }


def _recommend_action(well: dict) -> str:
    if well["health_score"] < 0.6:
        return "Schedule workover — stimulation or recompletion recommended"
    elif well["water_cut_pct"] > 30:
        return "Evaluate water shut-off treatment or infill drilling"
    elif well["pressure_psi"] < 6500:
        return "Initiate artificial lift or gas injection program"
    else:
        return "Continue monitoring — no immediate action required"
