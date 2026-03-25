"""
FastAPI Router — Recommendations, Economics, Sensors
"""
from fastapi import APIRouter, Query
from data.seed_data import RECOMMENDATIONS
from services.economics import analyze_economics
from services.ground_scanner import get_live_readings
from services.ai_engine import analyze_geological_patterns

router = APIRouter(prefix="/api", tags=["analysis"])


@router.get("/recommendations")
def get_recommendations():
    return {"recommendations": RECOMMENDATIONS, "total": len(RECOMMENDATIONS)}


@router.get("/economics/{field_id}")
def get_economics(field_id: str, oil_price: float = Query(82.0)):
    return analyze_economics(field_id, oil_price)


@router.get("/sensor/live")
def get_sensor_live(field_id: str = Query(None)):
    return get_live_readings(field_id)


@router.get("/geological/analyze")
def geological_analyze(lat: float = Query(45.45), lng: float = Query(53.08), radius_km: float = Query(50)):
    return analyze_geological_patterns(lat, lng, radius_km)


@router.get("/probability-map")
def get_probability_map():
    """Return a grid of oil probability scores for the world map heatmap."""
    import random, math
    points = []
    hotspots = [
        (45.45, 53.08, 0.97), (45.61, 51.21, 0.95), (25.97, 49.28, 0.99),
        (31.83, -102.5, 0.93), (30.27, 47.63, 0.96), (51.56, 53.63, 0.91),
        (60.12, 75.44, 0.88), (3.98, 5.42, 0.82), (29.5, 47.5, 0.90),
        (56.0, 43.0, 0.85), (20.0, 58.0, 0.88), (-8.0, -35.0, 0.72),
    ]
    rng = random.Random(42)
    for lat_hs, lng_hs, base_prob in hotspots:
        for _ in range(30):
            dlat = rng.gauss(0, 3.5)
            dlng = rng.gauss(0, 3.5)
            dist = math.sqrt(dlat**2 + dlng**2)
            prob = base_prob * math.exp(-0.08 * dist) + rng.uniform(-0.05, 0.05)
            if prob > 0.35:
                points.append({
                    "lat": round(lat_hs + dlat, 4),
                    "lng": round(lng_hs + dlng, 4),
                    "probability": round(min(max(prob, 0.3), 1.0), 3),
                })
    return {"points": points, "total": len(points)}
