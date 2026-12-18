"""
Pydantic Models for Report Validation and Serialization.
"""

from typing import Optional
from pydantic import BaseModel, Field, field_validator


class ReportBase(BaseModel):
    """
    Base schema shared by Lost and Found reports with field validation.
    """
    item_name: str = Field(
        ...,
        min_length=2,
        max_length=100,
        description="Name or title of the item (e.g. 'Black Leather Wallet')",
        examples=["Black Leather Wallet"]
    )
    color: Optional[str] = Field(
        None,
        max_length=50,
        description="Color of the item (optional)",
        examples=["Black"]
    )
    location: str = Field(
        ...,
        min_length=2,
        max_length=150,
        description="Location where item was lost or found",
        examples=["College Library 2nd Floor"]
    )
    date: str = Field(
        ...,
        min_length=4,
        max_length=50,
        description="Date of event formatted as YYYY-MM-DD",
        examples=["2026-08-15"]
    )
    description: str = Field(
        ...,
        min_length=3,
        max_length=1000,
        description="Detailed description to aid identification",
        examples=["Black trifold wallet containing student ID card."]
    )

    @field_validator("item_name", "location", "description")
    @classmethod
    def check_not_whitespace(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Field cannot be empty or solely whitespace.")
        return v.strip()


class LostReportCreate(ReportBase):
    """Payload schema for submitting a lost item report."""
    pass


class FoundReportCreate(ReportBase):
    """Payload schema for submitting a found item report."""
    pass


class ReportResponse(BaseModel):
    """Serialized report response matching SQLite reports table schema."""
    id: int
    report_type: str
    item_name: str
    color: Optional[str] = None
    location: str
    date: str
    description: str
    status: str

    model_config = {"from_attributes": True}


class ReportCreateResponse(BaseModel):
    """Response returned upon successful creation of a report."""
    message: str
    id: int
    report_type: str
    status: str
    data: ReportResponse
