# FindMate AI – AI-Powered Lost and Found Management System

FindMate AI is a web-based Lost and Found Management System designed to simplify the process of reporting, searching, and identifying potentially matching lost and found items.

The project aims to make item recovery easier by bringing lost and found reports into a centralized platform. It is being developed with an AI-assisted matching approach to help users identify possible matches based on item details such as name, colour, location, and description.

## Project Overview

Losing personal belongings in colleges, institutions, and public spaces can be frustrating. Similarly, people who find misplaced belongings may not know how to reach their owners.

FindMate AI addresses this problem by providing a centralized platform where users can:

- Report lost items.
- Report found items.
- View submitted reports.
- Explore potential matches between lost and found reports.

The long-term goal is to introduce an intelligent, agent-based matching workflow that can retrieve relevant reports, compare item details, and rank potential matches.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| JavaScript | Frontend functionality |
| Python | Backend logic and matching components |
| FastAPI | REST API development |
| SQLite | Database management |
| Streamlit | Initial application prototype |

## System Architecture

The project follows a frontend-backend architecture.

```text
             User
              |
              v
       React Frontend
              |
              | HTTP / JSON
              v
        FastAPI Backend
              |
              v
        SQLite Database
```

The React frontend provides the user interface, while FastAPI handles backend requests and database operations. SQLite stores the lost and found reports.

Python-based matching components are part of the planned intelligent matching workflow.

## Main Features

### 1. Dashboard
Provides an overview of the Lost and Found Management System.

### 2. Report Lost Items
Allows users to submit details about items they have lost.

### 3. Report Found Items
Allows users to report items they have found.

### 4. View Reports
Provides an interface to view submitted lost and found reports.

### 5. AI Matching – Planned Enhancement
The matching workflow is intended to identify potential relationships between lost and found reports using item attributes such as:

- Item name
- Colour
- Location
- Description

## Agent-Based Architecture – Future Development

FindMate AI is being developed towards an agent-based architecture.

The planned workflow consists of:

1. **Coordinator Agent:** Coordinates the matching workflow and delegates tasks.
2. **Search Agent:** Retrieves relevant candidate reports from the database.
3. **Match Agent:** Compares item attributes and calculates similarity scores.
4. **Ranking Agent:** Ranks potential matches based on their scores.

The goal is to make the matching process more intelligent and explainable.

## Project Structure

```text
FindMate AI/
│
├── agents/
├── assets/
├── backend/
│   ├── agents/
│   ├── database/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── main.py
│
├── database/
├── frontend/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       └── services/
│
├── legacy/
├── models/
├── pages/
├── utils/
├── app.py
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Python 3.10 or above
- Node.js and npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Liriksha196/FindMate-AI.git
cd FindMate-AI
```

### Backend Setup

Create and activate a virtual environment:

```bash
python -m venv .venv
```

On Windows:

```powershell
.venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r backend/requirements.txt
```

Start the FastAPI server:

```bash
uvicorn backend.main:app --reload
```

The API documentation can be accessed at:

```text
http://127.0.0.1:8000/docs
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

*Note: The frontend-backend integration and complete end-to-end workflow are still under development.*

## Future Enhancements

- Complete React and FastAPI integration.
- Integrate the Search, Match, Coordinator, and Ranking agents.
- Implement semantic similarity using text embeddings.
- Improve candidate retrieval and matching accuracy.
- Generate understandable explanations for potential matches.
- Add user authentication and report management.
- Improve the overall user experience.

## Current Development Status

FindMate AI is an ongoing full-stack development project.

The initial Streamlit prototype has been retained as a legacy version while the project transitions towards a React-based frontend and FastAPI backend.

The intelligent matching and complete agent-based workflow are planned enhancements.

## Author

**Liriksha J.P.**

B.Tech – Information Technology

Velammal College of Engineering and Technology

GitHub: https://github.com/Liriksha196

---

*FindMate AI – Making Lost Things Find Their Way Home.*
