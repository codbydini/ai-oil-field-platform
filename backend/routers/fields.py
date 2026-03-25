"""
FastAPI Router — Oil Fields
"""
from fastapi import APIRouter, HTTPException, Query
from data.seed_data import OIL_FIELDS
from services.satellite import analyze_satellite_imagery
from services.ai_engine import analyze_geological_patterns

router = APIRouter(prefix="/api", tags=["fields"])


@router.get("/fields")
def get_fields():
    return {"fields": OIL_FIELDS, "total": len(OIL_FIELDS)}


@router.get("/fields/{field_id}")
def get_field(field_id: str):
    field = next((f for f in OIL_FIELDS if f["id"] == field_id), None)
    if not field:
        raise HTTPException(status_code=404, detail="Field not found")
    return field


@router.post("/predict")
def predict_oil(lat: float = Query(...), lng: float = Query(...)):
    geo = analyze_geological_patterns(lat, lng)
    sat = analyze_satellite_imagery(lat, lng)
    combined = round(0.6 * geo["overall_oil_probability"] + 0.4 * sat["oil_surface_probability"], 3)
    return {
        "coordinates": {"lat": lat, "lng": lng},
        "geological_analysis": geo,
        "satellite_analysis": sat,
        "combined_oil_probability": combined,
        "classification": (
            "HIGH" if combined >= 0.75 else "MEDIUM" if combined >= 0.50 else "LOW"
        ),
    }


@router.get("/satellite/analyze")
def satellite_analyze(lat: float = Query(45.45), lng: float = Query(53.08)):
    return analyze_satellite_imagery(lat, lng)
