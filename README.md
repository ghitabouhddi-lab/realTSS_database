# RealTSS

RealTSS is a secure, role-based research data management platform designed for academic and clinical research workflows. It supports structured project organization, participant access control, and scalable data management, with an AI-powered assistant for user support.

---

# 🚀 Tech Stack

## Backend

* FastAPI (Python 3.11)
* MySQL
* Pytest (testing)
* Flake8 (linting)

## Frontend

* React
* Node.js (recommended: v20)
* npm

## DevOps

* GitHub Actions (CI)
* Git branching workflow

---

# 📁 Project Structure

```text
repo-root/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   ├── python_check.py
│   │   │   └── database.py
│   │   ├── modules/
│   │   ├── main.py
│   │   └── router.py
│   ├── requirements.in
│   ├── requirements.txt
│   ├── setup.sh
│   ├── .python-version
│   └── .venv/              # DO NOT COMMIT
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── migrations/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .gitignore
└── README.md
```

---

# ⚙️ Team Setup Rules (VERY IMPORTANT)

To avoid environment issues:

* ✅ Use **Python 3.11** (backend)
* ✅ Use project virtual environment: `backend/.venv`
* ❌ Do NOT use system Python
* ✅ Install dependencies only via `requirements.txt`
* ✅ Use Node.js v20 for frontend
* ❌ Do NOT commit `.venv` or `.env`

---

# 🧩 Prerequisites

Install before starting:

* Python **3.11**
* Node.js **v20**
* npm
* MySQL Server
* Git
* VS Code (recommended)

## Pre-commit Hooks

This project uses pre-commit hooks for Python code quality.

---

# 🧪 Backend Setup (FastAPI)

## 🔹 First-time setup (Recommended)

```bash
cd backend
bash setup.sh
```

---

## 🔹 Manual setup (alternative)

```bash
cd backend
python3.11 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```
### Install Git hooks
From the repository root:

```bash
pre-commit install
```

### Run checks manually
```bash
pre-commit run --all-files
```

### What runs automatically
- Black
- Flake8
---

## 🔹 Activate environment (every session)

```bash
cd backend
source .venv/bin/activate
```

---

## 🔹 Verify setup

```bash
python --version
which python
```

Expected:

```text
Python 3.11.x
backend/.venv/bin/python
```

---

## 🔹 Run backend server

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload
```

App runs at:

```text
http://127.0.0.1:8000
```

---

## 🔹 Run tests

```bash
pytest
```

---

## 🔹 Lint code

```bash
flake8 .
```

---

# 🖥️ Frontend Setup (React)

## 🔹 Install dependencies

```bash
cd frontend
npm install
```

---

## 🔹 Run frontend

```bash
npm start
```

Frontend runs at:

```text
http://localhost:3000
```

---

## 🔹 Build frontend

```bash
npm run build
```

---

# 🗄️ Database Setup (MySQL)

## 🔹 Create database

```sql
CREATE DATABASE realtss;
```

---

## 🔹 Apply schema

```bash
mysql -u root -p realtss < database/schema.sql
```

---

## 🔹 Environment variables

Create `.env` in `backend/`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=realtss
```

⚠️ Do NOT commit `.env`

---

# 🧠 Python Version Enforcement

* `.python-version` ensures Python 3.11
* App will fail if wrong Python is used
* CI enforces version automatically

---

# 🧑‍💻 VS Code Setup

1. Press `Cmd + Shift + P`
2. Select `Python: Select Interpreter`
3. Choose:

```text
backend/.venv/bin/python
```

---

# 🔄 Git Workflow

## Branches

* `Develop` → active development
* `Test` → integration/staging
* `main` → production

---

## Workflow

```bash
git checkout Develop
git pull origin Develop
git checkout -b feature/<issuenumber>-your-feature
```

After changes:

```bash
git add .
git commit -m "feat: your message"
git push origin feature/your-feature
```

Create PR → `Develop`

---

# 🤖 GitHub Actions (CI)

Runs automatically on:

* push
* pull request

Checks:

* Python 3.11 enforced
* Dependencies install correctly
* Linting (flake8)
* Tests (pytest)

❗ PR must pass CI before merge

---

# 🚨 Common Issues & Fixes

## Wrong Python version

```bash
python --version
```

Fix:

```bash
cd backend
source .venv/bin/activate
```

---

## VS Code using wrong interpreter

* `Cmd + Shift + P`
* Select correct `.venv`

---

## Broken environment

```bash
cd backend
rm -rf .venv
bash setup.sh
```

---

## Dependencies issue

```bash
pip install -r requirements.txt
```

---

# 📌 Team Guidelines

* Always activate `.venv` before backend work
* Do not push broken code
* Run tests before PR
* Follow branch naming:

  * `feature/...`
  * `bugfix/...`
  * `chore/...`

---

# ✅ Final Notes

This project enforces:

* Same Python version across all environments
* Locked dependencies
* CI validation before merge

This ensures:

* No “works on my machine” issues
* Easy onboarding
* Stable development workflow

---

# 💬 Quick Start Summary (to teammates)

```bash
git clone <repo>
cd backend
bash setup.sh
source .venv/bin/activate
cd ../frontend
npm install
npm start
```

---
