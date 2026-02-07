import os
from dotenv import load_dotenv

load_dotenv()

FRED_API_KEY = os.getenv("FRED_API_KEY", "")

# FRED series IDs for macro indicators
MACRO_SERIES = {
    "gdp": {"id": "GDP", "name": "Gross Domestic Product", "unit": "Billions $", "frequency": "quarterly"},
    "real_gdp": {"id": "GDPC1", "name": "Real GDP", "unit": "Billions $", "frequency": "quarterly"},
    "cpi": {"id": "CPIAUCSL", "name": "Consumer Price Index", "unit": "Index", "frequency": "monthly"},
    "core_cpi": {"id": "CPILFESL", "name": "Core CPI", "unit": "Index", "frequency": "monthly"},
    "unemployment": {"id": "UNRATE", "name": "Unemployment Rate", "unit": "%", "frequency": "monthly"},
    "fed_funds": {"id": "FEDFUNDS", "name": "Fed Funds Rate", "unit": "%", "frequency": "monthly"},
    "manufacturing": {"id": "MANEMP", "name": "Manufacturing Employment", "unit": "Thousands", "frequency": "monthly"},
}

# FRED series IDs for market indicators
MARKET_SERIES = {
    "sp500": {"id": "SP500", "name": "S&P 500", "unit": "Index", "frequency": "daily"},
    "nasdaq": {"id": "NASDAQ100", "name": "NASDAQ 100", "unit": "Index", "frequency": "daily"},
    "usd_eur": {"id": "DEXUSEU", "name": "USD/EUR Exchange Rate", "unit": "USD per EUR", "frequency": "daily"},
    "jpy_usd": {"id": "DEXJPUS", "name": "JPY/USD Exchange Rate", "unit": "JPY per USD", "frequency": "daily"},
    "treasury_10y": {"id": "DGS10", "name": "10-Year Treasury Yield", "unit": "%", "frequency": "daily"},
    "treasury_2y": {"id": "DGS2", "name": "2-Year Treasury Yield", "unit": "%", "frequency": "daily"},
    "gold": {"id": "GOLDAMGBD228NLBM", "name": "Gold Price (London)", "unit": "USD/oz", "frequency": "daily"},
    "oil_wti": {"id": "DCOILWTICO", "name": "WTI Crude Oil", "unit": "USD/barrel", "frequency": "daily"},
}

# Cache TTLs in seconds
CACHE_TTL = {
    "daily": 3600,       # 1 hour
    "monthly": 14400,    # 4 hours
    "quarterly": 43200,  # 12 hours
}
