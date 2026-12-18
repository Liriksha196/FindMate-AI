import streamlit as st
import sqlite3


DATABASE_NAME = "lost_found.db"


def get_reports():
    connection = sqlite3.connect(DATABASE_NAME)

    cursor = connection.cursor()

    cursor.execute("""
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
        ORDER BY id DESC
    """)

    reports = cursor.fetchall()

    connection.close()

    return reports


# -----------------------------------
# Page UI
# -----------------------------------

st.title("📋 View Reports")

st.write("View all active lost and found reports.")

st.divider()


reports = get_reports()


if not reports:

    st.info("No reports have been submitted yet.")

else:

    st.write(f"### {len(reports)} Report(s) Found")

    for report in reports:

        (
            report_id,
            report_type,
            item_name,
            color,
            location,
            date,
            description,
            status
        ) = report

        if report_type == "lost":
            icon = "🔴"
            title = "Lost Item"
        else:
            icon = "🟢"
            title = "Found Item"

        with st.container(border=True):

            st.subheader(
                f"{icon} {title} — {item_name}"
            )

            col1, col2 = st.columns(2)

            with col1:
                st.write(f"**Color:** {color}")
                st.write(f"**Location:** {location}")

            with col2:
                st.write(f"**Date:** {date}")
                st.write(f"**Status:** {status}")

            st.write(
                f"**Description:** {description}"
            )

            st.caption(f"Report ID: {report_id}")

        st.write("")