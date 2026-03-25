"""
Ground Scanner Integration Service — simulates magnetic, gravity, gas and temperature sensors.
"""
import random
import time
from typing import Dict, Any, List


def get_live_readings(field_id: str = None) -> Dict[str, Any]:
    """Simulate real-time ground scanner telemetry."""
    t = time.time()
    rng = random.Random(int(t * 10) % 99999)

    return {
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "field_id": field_id or "global",
        "sensors": {
            "magnetic_field": {
                "value": round(rng.uniform(48000, 52000), 2),
                "unit": "nT",
                "anomaly": round(rng.uniform(-450, 450), 2),
                "status": "NORMAL" if abs(rng.uniform(-450, 450)) < 300 else "ANOMALY",
            },
            "gravity": {
                "value": round(rng.uniform(9.7800, 9.8200), 6),
                "unit": "m/s²",
                "bouguer_anomaly_mgal": round(rng.uniform(-120, 180), 3),
                "status": "NORMAL",
            },
            "gas_microseepage": {
                "methane_ppm": round(rng.uniform(1.7, 28.5), 3),
                "ethane_ppm": round(rng.uniform(0.1, 4.2), 3),
                "propane_ppm": round(rng.uniform(0.0, 1.8), 3),
                "status": "ELEVATED" if rng.random() > 0.65 else "NORMAL",
            },
            "surface_temperature": {
                "value_celsius": round(rng.uniform(18.0, 45.0), 2),
                "thermal_gradient": round(rng.uniform(25, 55), 2),
                "unit": "°C/km",
                "status": "NORMAL",
            },
            "seismic_activity": {
                "vibration_hz": round(rng.uniform(0.1, 12.5), 3),
                "amplitude_mm": round(rng.uniform(0.001, 2.5), 4),
                "status": "QUIET",
            },
        },
        "device": {
            "model": "GeoScan Pro X500",
            "firmware": "v3.2.1",
            "battery_pct": round(rng.uniform(62, 100), 1),
            "gps_accuracy_m": round(rng.uniform(0.3, 2.1), 2),
        },
    }


def get_sensor_history(well_id: str, hours: int = 24) -> List[Dict[str, Any]]:
    """Return simulated historical sensor readings for a well."""
    readings = []
    rng = random.Random(hash(well_id) % 99999)
    base_methane = rng.uniform(2.0, 20.0)
    for i in range(hours):
        readings.append({
            "hour_offset": -i,
            "methane_ppm": round(base_methane + rng.uniform(-2, 2), 3),
            "magnetic_anomaly_nT": round(rng.uniform(-300, 300), 1),
            "gravity_mgal": round(rng.uniform(-80, 120), 2),
            "surface_temp_c": round(rng.uniform(20, 40), 1),
        })
    return list(reversed(readings))
