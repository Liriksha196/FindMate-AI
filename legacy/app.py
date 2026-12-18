import streamlit as st

st.set_page_config(
    page_title="FindMate AI",
    page_icon="🔍",
    layout="centered"
)

st.title("🔍 FindMate AI")
st.subheader("Your Intelligent Lost & Found Companion")

st.write(
    "FindMate AI helps people reconnect with their lost belongings "
    "using intelligent AI-powered matching."
)

st.divider()

st.subheader("What would you like to do?")

col1, col2 = st.columns(2)

with col1:
    st.button(
        "📤 Report Lost Item",
        use_container_width=True
    )

with col2:
    st.button(
        "📥 Report Found Item",
        use_container_width=True
    )

st.divider()

st.subheader("📊 FindMate AI Statistics")

col1, col2 = st.columns(2)

with col1:
    st.metric("Lost Reports", 0)

with col2:
    st.metric("Found Reports", 0)