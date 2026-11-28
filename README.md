# CareerPulse AI

A starter monorepo for a responsive job-search platform.

## Stack
- Backend: Python, Django, Django REST Framework
- Frontend: React + Vite + Tailwind CSS
- Database: PostgreSQL (SQLite is used by default for local setup)
- Planned: JWT authentication, resume matching, job alerts, application tracking

> This is a project scaffold, not a finished job-search product. Job-source integrations must use permitted APIs/feeds or sources whose terms allow access. Applications should be reviewed and submitted by the user.

## 1. Backend setup (Windows PowerShell)

```powershell
cd backend
py -m venv venv
.env\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

API health endpoint: http://127.0.0.1:8000/api/health/

## 2. Frontend setup

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173/

## 3. Next development milestones
1. User registration/login and JWT.
2. Job and company models + DRF CRUD/search endpoints.
3. Approved job-source integrations and 24-hour filters.
4. Resume upload and explainable resume/job matching.
5. Saved jobs and application tracker.
6. Responsive dashboard, tests, deployment and security review.

## Environment variables
Copy `backend/.env.example` to `backend/.env` and configure values as needed.
Do not commit secrets or API keys.
