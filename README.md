# PalateWise

## A Personalized Food Discovery and Preference Management Platform

PalateWise is a web-based food discovery and recommendation platform designed to provide personalized dish recommendations, restaurant exploration, preference management, craving-based search, and group dining decision support.

## Objectives

- Provide personalized food and restaurant recommendations.
- Support natural-language craving-based food discovery.
- Learn user preferences through interaction history.
- Recommend restaurants based on individual and group preferences.
- Support group dining decisions through voting.
- Evaluate recommendation performance using appropriate ranking metrics.

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | Next.js, TypeScript, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Driver | Psycopg |
| Database Migration | Alembic |
| Authentication | JWT |
| Machine Learning | Scikit-learn |
| Recommendation | TF-IDF, Cosine Similarity |
| Natural Language Processing | Keyword Extraction, Regular Expressions |
| Data Processing | Pandas, NumPy |
| Map Integration | OpenStreetMap, Leaflet |
| Testing | Pytest, HTTPX, HTTPX2 |
| Version Control | Git, GitHub |

## Prerequisites

- Python 3.13
- Node.js 24
- npm 11
- PostgreSQL 17
- Git

## Repository Setup

```bash
git clone https://github.com/harshaaa69/PalateWise.git
cd PalateWise
```

## Python Environment Setup

### Python Setup on macOS

```bash
python3.13 -m venv .venv
source .venv/bin/activate
```

### Python Setup on Windows PowerShell

```powershell
py -3.13 -m venv .venv
.venv\Scripts\Activate.ps1
```

## Backend Dependency Installation

```bash
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt
python -m pip check
```

## Database Setup

Ensure PostgreSQL is installed and running on port 5432.

Connect to PostgreSQL using an administrator account.

```bash
psql -U postgres -d postgres
```

Execute the following commands inside psql:

```sql
CREATE ROLE palatewise_user WITH LOGIN;
\password palatewise_user
CREATE DATABASE palatewise_db OWNER palatewise_user ENCODING 'UTF8';
REVOKE ALL ON DATABASE palatewise_db FROM PUBLIC;
\q
```

Configure PostgreSQL authentication to require SCRAM-SHA-256 password authentication for the palatewise_user role.

## Environment Configuration

### Environment Configuration on macOS

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

### Environment Configuration on Windows PowerShell

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env.local
```

Update `backend/.env` with the configured PostgreSQL credentials.

## Running the Backend

From the project root with the virtual environment activated:

```bash
cd backend
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## Running the Frontend

Open a separate terminal from the project root:

```bash
cd frontend
npm ci
npm run dev
```

## Application URLs

| Service | URL |
| --- | --- |
| Frontend | [Open Frontend](http://localhost:3000) |
| Backend | [Open Backend](http://127.0.0.1:8000) |
| Swagger UI | [API Documentation](http://127.0.0.1:8000/docs) |
| Backend Health | [Backend Health Endpoint](http://127.0.0.1:8000/api/health) |
| Database Health | [Database Health Endpoint](http://127.0.0.1:8000/api/health/database) |

## Backend Testing

From the project root with the virtual environment activated:

```bash
python tests/backend/test_db_connection.py
python -m pytest tests/backend -v -s -W error
```

With the backend server running:

```bash
curl -i http://127.0.0.1:8000/
curl -i http://127.0.0.1:8000/api/health
curl -i http://127.0.0.1:8000/api/health/database
```

On Windows PowerShell, use `curl.exe` for the same commands.

## Frontend Verification

```bash
cd frontend
npm run lint
npm run build
```

## Project Structure

```text
PalateWise/
├── backend/
├── frontend/
├── datasets/
│   ├── raw/
│   └── processed/
├── notebooks/
├── models/
├── research/
├── reports/
├── docs/
├── tests/
│   └── backend/
├── pyrightconfig.json
├── .gitignore
└── README.md
```

## Development Status

| Phase | Status |
| --- | --- |
| Project Initialization | Completed |
| Dataset Collection and Preparation | Pending |
| Database Schema Development | Pending |
| Backend API Development | Pending |
| Recommendation Engine | Pending |
| NLP-Based Craving Search | Pending |
| User Preference Learning | Pending |
| Group Dining Recommendation | Pending |
| Frontend Development | Pending |
| System Testing and Evaluation | Pending |
| Deployment and Documentation | Pending |

## Security

Environment credentials, virtual environments, generated files, installed dependencies, and raw datasets are excluded from version control.

## Platform Compatibility

The initial application has been verified on macOS ARM64. Windows setup instructions are provided, with Windows execution verification pending.

## Project Status

Under Development
