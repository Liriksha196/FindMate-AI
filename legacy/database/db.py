import sqlite3

DATABASE_NAME = "lost_found.db"


def create_database():
    connection = sqlite3.connect(DATABASE_NAME)

    cursor = connection.cursor()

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

    connection.commit()
    connection.close()


def insert_report(
    report_type,
    item_name,
    color,
    location,
    date,
    description
):
    connection = sqlite3.connect(DATABASE_NAME)

    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO reports (
            report_type,
            item_name,
            color,
            location,
            date,
            description
        )
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        report_type,
        item_name,
        color,
        location,
        date,
        description
    ))

    connection.commit()
    connection.close()


if __name__ == "__main__":
    create_database()
    print("Database created successfully!")