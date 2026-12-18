"""
REST API Routes for Lost and Found Reports.
"""

from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query, status

from models.report import (
    LostReportCreate,
    FoundReportCreate,
    ReportResponse,
    ReportCreateResponse
)
from services import report_service

router = APIRouter(prefix="/api/reports", tags=["Reports"])


@router.post(
    "/lost",
    response_model=ReportCreateResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit a Lost Item Report"
)
def submit_lost_report(payload: LostReportCreate):
    """
    Validates payload, stores report with report_type = 'lost',
    and returns newly created report ID and confirmation information.
    """
    created_report = report_service.create_report("lost", payload)
    return ReportCreateResponse(
        message="Lost item report submitted successfully.",
        id=created_report.id,
        report_type=created_report.report_type,
        status=created_report.status,
        data=created_report
    )


@router.post(
    "/found",
    response_model=ReportCreateResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit a Found Item Report"
)
def submit_found_report(payload: FoundReportCreate):
    """
    Validates payload, stores report with report_type = 'found',
    and returns newly created report ID and confirmation information.
    """
    created_report = report_service.create_report("found", payload)
    return ReportCreateResponse(
        message="Found item report submitted successfully.",
        id=created_report.id,
        report_type=created_report.report_type,
        status=created_report.status,
        data=created_report
    )


@router.get(
    "",
    response_model=List[ReportResponse],
    summary="Get All Reports"
)
def list_reports(
    report_type: Optional[str] = Query(
        None,
        description="Filter by report type: 'lost' or 'found'"
    )
):
    """
    Retrieves all reports stored in SQLite.
    Supports optional filtering by report_type ('lost' or 'found').
    """
    if report_type:
        clean_type = report_type.lower().strip()
        if clean_type not in ("lost", "found"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid report_type filter. Must be 'lost' or 'found'."
            )
        return report_service.get_reports(report_type=clean_type)
    return report_service.get_reports()


@router.get(
    "/{report_id}",
    response_model=ReportResponse,
    summary="Get Single Report by ID"
)
def get_report(report_id: int):
    """
    Retrieves a single report by its ID.
    Returns HTTP 404 if the report does not exist.
    """
    report = report_service.get_report_by_id(report_id)
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Report with ID {report_id} not found."
        )
    return report
