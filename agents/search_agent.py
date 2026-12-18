import sqlite3


DATABASE_NAME = "lost_found.db"


def search_found_items(item_name, color=None, location=None):
    """
    Search the database for found items that could potentially
    match a lost item.
    """

    connection = sqlite3.connect(DATABASE_NAME)
    cursor = connection.cursor()

    query = """
        SELECT
            id,
            report_type,
            item_name,
            color,
            location,
            date,
            description,
            status
        FROM reports
        WHERE report_type = 'found'
        AND status = 'active'
    """

    parameters = []

    # Search by item name
    if item_name:
        query += " AND LOWER(item_name) LIKE LOWER(?)"
        parameters.append(f"%{item_name}%")

    # Search by color if provided
    if color:
        query += " AND LOWER(color) LIKE LOWER(?)"
        parameters.append(f"%{color}%")

    # Search by location if provided
    if location:
        query += " AND LOWER(location) LIKE LOWER(?)"
        parameters.append(f"%{location}%")

    cursor.execute(query, parameters)

    results = cursor.fetchall()

    connection.close()

    return results