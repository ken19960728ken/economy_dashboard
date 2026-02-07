from pydantic import BaseModel


class DataPoint(BaseModel):
    date: str
    value: float


class IndicatorResponse(BaseModel):
    key: str
    name: str
    unit: str
    frequency: str
    data: list[DataPoint]
    latest_value: float | None = None
    latest_date: str | None = None


class BatchResponse(BaseModel):
    indicators: list[IndicatorResponse]
