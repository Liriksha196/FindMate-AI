# 🔍 FindMate AI — Intelligent Lost & Found Web Application

FindMate AI is a modern, full-stack lost-and-found platform powered by a multi-agent AI architecture. It empowers communities and campuses to report lost or found belongings and leverages an explainable AI matching pipeline to reconnect owners with their items with transparent match rationales.

---

## 🏗️ Architecture Overview

```
FindMate AI/
├── backend/                  # FastAPI REST API
│   ├── main.py               # Application entrypoint & routes
│   ├── database/             # SQLite connection & initialization
│   ├── models/               # Pydantic validation schemas
│   ├── services/             # Report CRUD operations
│   ├── agents/               # Multi-agent AI pipeline
│   │   ├── search_agent.py   # Candidate discovery & query agent
│   │   ├── match_agent.py    # Multi-factor attribute similarity agent
│   │   ├── ranking_agent.py  # Confidence scoring & ranking agent
│   │   └── coordinator.py    # Master orchestrator
│   └── requirements.txt      # Python dependencies
│
├── frontend/                 # React + Vite UI
│   ├── src/
│   │   ├── api/              # API communication client
│   │   ├── components/       # Reusable UI cards & navbar
│   │   └── pages/            # Dashboard, Forms, View, AI Matches
│   └── package.json          # Node dependencies
│
├── legacy/                   # Preserved original Streamlit prototype
│   ├── app.py
│   ├── pages/
│   ├── agents/
│   └── database/
│
├── lost_found.db             # Shared SQLite Database
├── .gitignore
└── README.md
```

---

## 🤖 Multi-Agent AI Workflow

Instead of relying on simple substring matching, FindMate AI implements a modular, multi-agent pipeline:

```mermaid
flowchart LR
    User([User]) --> Coordinator[Coordinator Agent]
    Coordinator --> SearchAgent[Search Agent]
    SearchAgent -->|Active Candidates| MatchAgent[Matching Agent]
    MatchAgent -->|Attribute Scores & Reasons| RankingAgent[Ranking & Decision Agent]
    RankingAgent -->|Ranked Matches + Explanations| Coordinator
    Coordinator --> User
```

1. **Coordinator Agent (`coordinator.py`)**:
   - Manages the lifecycle of a matching request for any lost item report.
   - Dispatches tasks to specialized subagents in sequence and aggregates results.
2. **Search Agent (`search_agent.py`)**:
   - Efficiently retrieves active candidate found items from the database.
   - Prevents early false negatives by casting a broad, candidate-level net.
3. **Matching Agent (`match_agent.py`)**:
   - Analyzes attribute similarity across 4 dimensions:
     - **Item Name**: Token set overlap & Levenshtein sequence matching.
     - **Color Matching**: Keyword normalization and shade overlap.
     - **Location Overlap**: Place name and token-level proximity.
     - **Description Context**: Keyword extraction and contextual intersection.
   - Generates human-explainable bullet points (e.g., *"Shared location: Science Building"*, *"Key description terms matched: sticker, nasa"*).
4. **Ranking & Decision Agent (`ranking_agent.py`)**:
   - Applies weighted composite scoring (Name 40%, Location 25%, Color 20%, Description 15%).
   - Classifies confidence tiers (`High`, `Moderate`, `Low`) and filters noisy low-confidence pairs.

> [!NOTE]
> Matching outputs are probabilistic similarity scores designed to aid manual identification. The system does not claim medical, legal, or forensic certification.

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm

---

### 1. Running the FastAPI Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies (if not using existing .venv)
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

- **Interactive API Docs (Swagger UI)**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **Health Check**: [http://127.0.0.1:8000/api/health](http://127.0.0.1:8000/api/health)

---

### 2. Running the React Frontend

In a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install packages
npm install

# Start Vite development server
npm run dev
```

- **Application URL**: [http://localhost:5173](http://localhost:5173)

---

### 3. Running the Legacy Streamlit Prototype (Backup)

The original Streamlit application remains preserved in `legacy/`:

```bash
streamlit run legacy/app.py
```

---

## 📡 REST API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health status |
| `GET` | `/api/stats` | Counts of lost, found, and total reports |
| `GET` | `/api/reports` | List all reports (filter with `?report_type=lost\|found`) |
| `GET` | `/api/reports/{id}` | Get single report by ID |
| `POST` | `/api/reports/lost` | Submit a lost item report |
| `POST` | `/api/reports/found` | Submit a found item report |
| `POST` | `/api/matches/{lost_report_id}` | Trigger multi-agent matching pipeline |

---

## 💡 Interview & Presentation Talking Points

1. **Why migrate from Streamlit to FastAPI + React?**
   - Streamlit reruns the entire Python script on every user interaction, which does not scale for rich interactive user flows.
   - Decoupling the frontend (React/Vite) from the backend (FastAPI) provides clear separation of concerns, enables independent deployments, optimizes bundle size, and allows mobile or third-party integrations.
2. **Explainable AI vs. Black-Box Score**:
   - Users and campus administrators need to know *why* two items are deemed a match. Our multi-agent matching agent generates granular factor breakdowns (e.g. matching keywords, location overlap, color similarity) alongside confidence tiers.
3. **Database Schema Continuity**:
   - All existing user records from the original SQLite database were preserved without schema corruption or data loss.
