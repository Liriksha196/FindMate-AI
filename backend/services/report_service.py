"""
Service Layer for Reports CRUD Operations.
Encapsulates SQL queries and business logic.
"""

from typing import List, Optional
from database.db import get_db
from models.report import ReportBase, ReportResponse


def create_report(report_type: str, data: ReportBase) -> ReportResponse:
    """
    Inserts a new lost or found report into SQLite and returns the created ReportResponse.
    """
    clean_color = data.color.strip() if data.color and data.color.strip() else None

    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO reports (
                report_type,
                item_name,
                color,
                location,
                date,
                description,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, 'active')
        """, (
            report_type.lower(),
            data.item_name,
            clean_color,
            data.location,
            data.date.strip(),
            data.description,
        ))
        new_id = cursor.lastrowid
        cursor.execute("SELECT * FROM reports WHERE id = ?", (new_id,))
        row = cursor.fetchone()
        return ReportResponse(**dict(row))


def get_reports(report_type: Optional[str] = None) -> List[ReportResponse]:
    """
    Retrieves reports from SQLite, optionally filtered by report_type ('lost' or 'found').
    Ordered by latest report ID first.
    """
    query = "SELECT * FROM reports"
    params = []

    if report_type:
        query += " WHERE report_type = ?"
        params.append(report_type.lower())

    query += " ORDER BY id DESC"

    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute(query, params)
        rows = cursor.fetchall()
        return [ReportResponse(**dict(row)) for row in rows]


def get_report_by_id(report_id: int) -> Optional[ReportResponse]:
    """
    Retrieves a single report by its unique ID.
    Returns None if no matching record is found.
    """
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM reports WHERE id = ?", (report_id,))
        row = cursor.fetchone()
        if row:
            return ReportResponse(**dict(row))
        return None
