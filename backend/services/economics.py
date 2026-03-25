"""
Economic Analysis Service.
"""
import random
from typing import Dict, Any


def analyze_economics(field_id: str, oil_price_usd: float = 82.0) -> Dict[str, Any]:
    rng = random.Random(hash(field_id) % 55555)

    drilling_cost = round(rng.uniform(15, 140), 1)
    reserves_mmbbl = round(rng.uniform(100, 5000), 1)
    recovery_factor = round(rng.uniform(0.30, 0.55), 2)
    recoverable = round(reserves_mmbbl * recovery_factor, 1)
    opex_per_bbl = round(rng.uniform(8, 22), 2)
    gross_revenue = round(recoverable * 1000000 * oil_price_usd / 1e9, 2)  # B USD
    total_opex = round(recoverable * 1000000 * opex_per_bbl / 1e9, 2)
    capex = round(drilling_cost * rng.uniform(3, 12), 1)  # M USD
    net_profit = round(gross_revenue * 1000 - total_opex * 1000 - capex, 1)  # M USD
    roi = round((net_profit / (capex + 1)) * 100, 1)
    payback_years = round(capex / max(net_profit / 20, 1), 1)

    return {
        "field_id": field_id,
        "oil_price_usd_bbl": oil_price_usd,
        "reserves_mmbbl": reserves_mmbbl,
        "recovery_factor": recovery_factor,
        "recoverable_mmbbl": recoverable,
        "costs": {
            "drilling_cost_musd": drilling_cost,
            "capex_musd": capex,
            "opex_per_bbl_usd": opex_per_bbl,
            "total_opex_busd": total_opex,
        },
        "financials": {
            "gross_revenue_busd": gross_revenue,
            "net_profit_musd": net_profit,
            "roi_pct": roi,
            "payback_years": payback_years,
            "npv_musd": round(net_profit * 0.82, 1),
            "irr_pct": round(rng.uniform(18, 65), 1),
        },
        "risk": {
            "geological_risk": rng.choice(["Low", "Medium", "High"]),
            "price_sensitivity_breakeven_usd": round(rng.uniform(28, 58), 2),
            "confidence": round(rng.uniform(0.72, 0.95), 3),
        },
    }
