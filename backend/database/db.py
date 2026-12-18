"""
SQLite Database Connection and Session Management for FindMate AI.
Safely connects to the root lost_found.db while preserving existing schema and rows.
"""

import sqlite3
from pathlib import Path
from typing import Generator
from contextlib import contextmanager

# Anchor database to root of FindMate AI project
DB_PATH = Path(__file__).resolve().parent.parent.parent / "lost_found.db"


def get_db_connection() -> sqlite3.Connection:
    """
    Creates and returns a SQLite connection with Row factory enabled
    for convenient dict-like column access.
    """
    if not DB_PATH.exists():
        raise FileNotFoundError(f"Database file not found at: {DB_PATH}")
    
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


@contextmanager
def get_db() -> Generator[sqlite3.Connection, None, None]:
    """
    Context manager for database connections ensuring proper commit,
    rollback on errors, and closing resources.
    """
    conn = get_db_connection()
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db() -> None:
    """
    Ensures the reports table exists in lost_found.db without altering existing columns.
    Preserves: id, report_type, item_name, color, location, date, description, status.
    """
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS reports (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                report_type TEXT NOT NULL,
                item_name TEXT NOT NULL,
                color TEXT,
                location TEXT NOT NULL,
                date TEXT NOT NULL,
                description TEXT NOT NULL,
                status TEXT DEFAULT 'active'
            )
        """)
