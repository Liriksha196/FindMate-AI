import streamlit as st
from database.db import insert_report


st.title("📥 Report a Found Item")

st.write("Tell us about the item you found.")

st.divider()


# -----------------------------
# Found Item Details
# -----------------------------

item_name = st.text_input(
    "Item Name",
    placeholder="Example: Black leather wallet"
)

color = st.text_input(
    "Color",
    placeholder="Example: Black"
)

location = st.text_input(
    "Where did you find it?",
    placeholder="Example: College library"
)

date = st.date_input(
    "When did you find it?"
)

description = st.text_area(
    "Describe the item",
    placeholder="Add any details that could help identify the owner..."
)


# -----------------------------
# Submit Found Report
# -----------------------------

if st.button(
    "Submit Found Report",
    use_container_width=True
):

    # Check required fields
    if not item_name or not location or not description:

        st.warning(
            "Please fill in the required fields."
        )

    else:

        # Save report to SQLite database
        insert_report(
            "found",
            item_name,
            color,
            location,
            str(date),
            description
        )

        st.success(
            "Found item report saved successfully! 🎉"
        )