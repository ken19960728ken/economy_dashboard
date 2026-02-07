from fastapi import APIRouter, HTTPException, Query
from config import MARKET_SERIES
from fred_client import fetch_series
from models.schemas import IndicatorResponse, BatchResponse

router = APIRouter(prefix="/api/markets", tags=["markets"])


def _build_indicator(key: str, meta: dict, start: str | None, end: str | None) -> IndicatorResponse:
    data = fetch_series(meta["id"], meta["frequency"], start, end)
    latest_value = data[-1]["value"] if data else None
    latest_date = data[-1]["date"] if data else None
    return IndicatorResponse(
        key=key,
        name=meta["name"],
        unit=meta["unit"],
        frequency=meta["frequency"],
        data=data,
        latest_value=latest_value,
        latest_date=latest_date,
    )


@router.get("/", response_model=BatchResponse)
def get_all_markets(
    start: str | None = Query(None, description="Start date YYYY-MM-DD"),
    end: str | None = Query(None, description="End date YYYY-MM-DD"),
):
    indicators = []
    for key, meta in MARKET_SERIES.items():
        try:
            indicators.append(_build_indicator(key, meta, start, end))
        except Exception as e:
            print(f"Warning: failed to fetch {key}: {e}")
    return BatchResponse(indicators=indicators)


@router.get("/{key}", response_model=IndicatorResponse)
def get_market_indicator(
    key: str,
    start: str | None = Query(None),
    end: str | None = Query(None),
):
    if key not in MARKET_SERIES:
        raise HTTPException(status_code=404, detail=f"Unknown market indicator: {key}")
    meta = MARKET_SERIES[key]
    try:
        return _build_indicator(key, meta, start, end)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"FRED API error: {e}")
