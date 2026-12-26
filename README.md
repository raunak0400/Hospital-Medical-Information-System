# Hospital Medical Information System

A role-based hospital management system: a **Flask + MongoDB REST API** and two **React** front ends — one for patients and general use, and a separate **staff portal** for hospital staff.

## What's inside

| Folder | What it is |
| --- | --- |
| [`backend/`](backend) | Flask REST API — MongoDB (PyMongo), JWT authentication, bcrypt password hashing |
| [`frontend/`](frontend) | React + Tailwind CSS app with dashboards and pages for each role (admin, doctor, nurse, …) |
| [`staff-portal/`](staff-portal) | Separate React portal for staff (Admin, Doctor, Nurse, Receptionist, Pharmacist), runs on port 3001 |

## Features

- **Authentication & roles** — registration and login with JWT, separate staff login, role-based access
- **Patient records** — create, view, update and delete patients; upload and list patient documents
- **Appointments** — schedule, list, update and cancel
- **Notifications** — per-user notifications with read state
- **Advanced search** across patient data
- **Analytics** — revenue, doctor performance and patient satisfaction, plus role-specific dashboards
- **Admin tools** — user and staff management, audit logs, system statistics, backup and maintenance endpoints

## Tech stack

- **Backend:** Python, Flask, PyMongo (MongoDB), PyJWT, bcrypt, Flask-CORS, Gunicorn
- **Front ends:** React, React Router, Axios, Recharts, Framer Motion, react-hot-toast, Tailwind CSS / Bootstrap
- **Deployment helpers:** `Procfile` (backend), `Dockerfile` + `nginx.conf` and `vercel.json` (staff portal)

## Getting started

### 1. Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp env.example .env              # then edit the values (see below)
python seed_staff_users.py       # optional: create the demo staff accounts
python app.py                    # API on http://127.0.0.1:5000
```

Settings are read from `.env` (see [`backend/env.example`](backend/env.example)):

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection string (defaults to `mongodb://localhost:27017/`) |
| `DB_NAME` | Database name (defaults to `healthcare_db`) |
| `JWT_SECRET_KEY` | **Secret used to sign login tokens.** Required in production; in development a random one is generated if it is not set |
| `JWT_ACCESS_TOKEN_EXPIRES` | Token lifetime in seconds (default `3600`) |
| `FLASK_ENV`, `DEBUG` | Environment mode |

### 2. Staff portal

```bash
cd staff-portal
npm install
cp .env.example .env             # set REACT_APP_API_BASE_URL to your backend
npm start                        # http://localhost:3001  (Windows: npm run start:ps)
```

More details: [`staff-portal/README.md`](staff-portal/README.md) and [`staff-portal/DEPLOYMENT.md`](staff-portal/DEPLOYMENT.md).

### Demo accounts

`backend/seed_staff_users.py` creates one demo account per staff role (`admin@`, `doctor@`, `nurse@`, `receptionist@` and `pharmacist@healthcare.com`). The demo passwords are listed in `🔑 Demo Login Credentials.txt`. **They are for local demos only — change or remove them before any real deployment.**

## Deployment

See [`backend/DEPLOYMENT.md`](backend/DEPLOYMENT.md) for the API and [`staff-portal/DEPLOYMENT.md`](staff-portal/DEPLOYMENT.md) for the portal.

## Contributing & security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2024 Raunak Kumar Jha
