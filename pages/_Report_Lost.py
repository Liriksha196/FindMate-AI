import streamlit as st

st.title("📤 Report a Lost Item")

st.write("Tell us about the item you lost.")

st.divider()

item_name = st.text_input(
    "Item Name",
    placeholder="Example: Black leather wallet"
)

color = st.text_input(
    "Color",
    placeholder="Example: Black"
)

location = st.text_input(
    "Where did you lose it?",
    placeholder="Example: College library"
)

date = st.date_input(
    "When did you lose it?"
)

description = st.text_area(
    "Describe the item",
    placeholder="Add any details that could help identify your item..."
)

if st.button("Submit Lost Report", use_container_width=True):

    if not item_name or not location or not description:
        st.warning("Please fill in the required fields.")

    else:
        st.success("Lost item report submitted successfully! 🎉")

        st.write("### Report Details")
        st.write("**Item:**", item_name)
        st.write("**Color:**", color)
        st.write("**Location:**", location)
        st.write("**Date:**", date)
        st.write("**Description:**", description)