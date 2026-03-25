"""
AI Geological Analysis Engine — stub simulating ML-based geological pattern analysis.
"""
import random
import math
from typing import Dict, Any


def analyze_geological_patterns(lat: float, lng: float, radius_km: float = 50) -> Dict[str, Any]:
    """Simulate ML analysis of geological patterns around a coordinate."""
    seed = int(abs(lat * 1000 + lng * 100)) % 10000
    rng = random.Random(seed)

    anticline_score = round(rng.uniform(0.3, 0.98), 3)
    sedimentary_score = round(rng.uniform(0.4, 0.99), 3)
    structural_trap = round(rng.uniform(0.2, 0.95), 3)
    fault_proximity = round(rng.uniform(0.1, 0.85), 3)

    oil_probability = round(
        0.4 * anticline_score + 0.3 * sedimentary_score + 0.2 * structural_trap + 0.1 * fault_proximity, 3
    )

    zones = []
    for i in range(5):
        angle = rng.uniform(0, 2 * math.pi)
        dist = rng.uniform(5, radius_km)
        zlat = lat + (dist / 111) * math.cos(angle)
        zlng = lng + (dist / (111 * math.cos(math.radians(lat)))) * math.sin(angle)
        zones.append({
            "lat": round(zlat, 5),
            "lng": round(zlng, 5),
            "probability": round(rng.uniform(0.55, 0.97), 3),
            "type": rng.choice(["Anticline", "Sedimentary Basin", "Structural Trap", "Salt Dome"]),
        })

    return {
        "analysis_type": "AI Geological Pattern Analysis",
        "model": "GeoNet-v2.1 (ResNet50 + Transformer)",
        "coordinates": {"lat": lat, "lng": lng},
        "radius_km": radius_km,
        "scores": {
            "anticline_score": anticline_score,
            "sedimentary_basin_score": sedimentary_score,
            "structural_trap_score": structural_trap,
            "fault_proximity_index": fault_proximity,
        },
        "overall_oil_probability": oil_probability,
        "confidence": round(rng.uniform(0.82, 0.97), 3),
        "predicted_zones": zones,
        "recommendation": _get_recommendation(oil_probability),
    }


def _get_recommendation(prob: float) -> str:
    if prob >= 0.85:
        return "HIGH PRIORITY — Immediate detailed seismic survey recommended"
    elif prob >= 0.65:
        return "MEDIUM PRIORITY — Additional ground scanner verification recommended"
    elif prob >= 0.45:
        return "LOW PRIORITY — Monitor with satellite data before further investment"
    else:
        return "UNLIKELY — No significant geological indicators detected"
