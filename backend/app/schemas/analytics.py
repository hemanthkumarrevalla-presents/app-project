from typing import Dict

from pydantic import BaseModel


class StatusCount(BaseModel):
    status: str
    count: int


class PriorityCount(BaseModel):
    priority: str
    count: int


class SummaryMetrics(BaseModel):
    total: int
    open: int
    closed: int
    in_progress: int
    resolved: int
    average_response_hours: float
    priority_breakdown: Dict[str, int]
