from datetime import datetime
from fredapi import Fred
from cachetools import TTLCache
from config import FRED_API_KEY, CACHE_TTL

fred = Fred(api_key=FRED_API_KEY)

# Separate caches for each TTL tier
_caches = {
    "daily": TTLCache(maxsize=256, ttl=CACHE_TTL["daily"]),
    "monthly": TTLCache(maxsize=256, ttl=CACHE_TTL["monthly"]),
    "quarterly": TTLCache(maxsize=256, ttl=CACHE_TTL["quarterly"]),
}


def fetch_series(series_id: str, frequency: str, start: str | None = None, end: str | None = None) -> list[dict]:
    """Fetch a FRED time series with TTL caching.

    Returns a list of {"date": "YYYY-MM-DD", "value": float} dicts.
    """
    cache_key = f"{series_id}:{start}:{end}"
    cache = _caches.get(frequency, _caches["daily"])

    if cache_key in cache:
        return cache[cache_key]

    kwargs = {}
    if start:
        kwargs["observation_start"] = start
    if end:
        kwargs["observation_end"] = end

    series = fred.get_series(series_id, **kwargs)
    # Drop NaN values and convert to list of dicts
    series = series.dropna()
    data = [
        {"date": idx.strftime("%Y-%m-%d"), "value": round(float(val), 4)}
        for idx, val in series.items()
    ]

    cache[cache_key] = data
    return data
