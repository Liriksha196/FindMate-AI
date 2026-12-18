"""
Search Agent: Candidate Retrieval.
Specialized agent responsible for retrieving candidate found items from the database.
"""

from typing import List, Dict, Any, Optional
from database.db import get_db


class SearchAgent:
    """
    Retrieves candidate found items for matching.
    Provides broad candidate discovery to avoid early false negatives.
    """

    @staticmethod
    def retrieve_candidates(
        lost_item_name: Optional[str] = None,
        status: str = "active"
    ) -> List[Dict[str, Any]]:
        """
        Fetches all active found items from the database to form candidate pool.
        """
        with get_db() as conn:
            cursor = conn.cursor()
            query = """
                SELECT id, report_type, item_name, color, location, date, description, status
                FROM reports
                WHERE report_type = 'found' AND status = ?
                ORDER BY id DESC
            """
            cursor.execute(query, (status,))
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
