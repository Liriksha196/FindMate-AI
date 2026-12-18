"""
Pydantic Schemas for Request Validation and Response Serialization.
"""

from pydantic import BaseModel, Field
from typing import Optional, List, Dict


class ReportCreate(BaseModel):
    item_name: str = Field(..., min_length=2, max_length=100, description="Name of the item")
    color: Optional[str] = Field(None, max_length=50, description="Color of the item")
    location: str = Field(..., min_length=2, max_length=150, description="Location where lost or found")
    date: str = Field(..., description="Date of the occurrence (YYYY-MM-DD)")
    description: str = Field(..., min_length=3, max_length=1000, description="Detailed item description")


class ReportResponse(BaseModel):
    id: int
    report_type: str
    item_name: str
    color: Optional[str] = None
    location: str
    date: str
    description: str
    status: str

    class Config:
        from_attributes = True


class StatsResponse(BaseModel):
    total_lost: int
    total_found: int
    total_reports: int


class MatchResult(BaseModel):
    candidate_report: ReportResponse
    match_score: int
    confidence_level: str
    reasons: List[str]
    breakdown: Dict[str, float]


class MatchResponse(BaseModel):
    lost_report: ReportResponse
    total_candidates_searched: int
    matches: List[MatchResult]
    generated_at: str
    summary: str
