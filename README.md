# Care Home Health — Caregiver Training & Data Engineering Platform

A full-stack caregiver training application extended with a **synthetic healthcare data pipeline**, patient analytics, and an AI-assisted caregiver support experience.

The project combines a React training interface, an Express authentication/training API, MongoDB Atlas, PySpark/Python ETL pipelines, and a separate FastAPI analytics service.

> **Data and safety notice:** The analytics datasets used for this project are **synthetically generated** for development and demonstration. They are not real patient records, and the risk/adherence scores described here are **rule-based demonstrations**, not clinically validated machine-learning models or medical advice.

## Features

### Caregiver training
- Authentication and protected frontend routes
- Training dashboard with interactive modules, slides, and quizzes
- Quiz scoring, answer review, and learner progress tracking
- Module content and optional video-slide support (video availability depends on configured video IDs)

### Data engineering & analytics
- Generate synthetic patient, vital-sign, and caregiver-visit data
- Batch ingestion from CSV and JSONL
- Python ETL pipeline for MongoDB (`pipelines/etl_to_mongodb.py`)
- PySpark transformation, validation, profiling, and dimensional modeling (`spark/etl_pipeline.py`)
- Patient monitoring and caregiver workload analytics
- FastAPI analytics endpoints and a React analytics dashboard
- CareBot integration using a Groq-hosted language model (requires a valid API key and supported model)

## Architecture

```mermaid
flowchart TD
    A["Synthetic CSV / JSONL data"] --> B["Python / PySpark ETL"]
    B --> C["Validation and data-quality checks"]
    C --> D["Fact / dimension datasets"]
    D --> E["MongoDB Atlas"]
    E --> F["FastAPI analytics service :8001"]
    E --> G["Express training API :5001"]
    G --> H["React / Vite frontend :5173"]
    F --> H
    I["Groq-hosted language model"] <--> F
```

The Express API handles training and authentication. The separate FastAPI service handles analytics and the CareBot chat endpoint. **Deploying the React frontend alone does not deploy either API.** Both services need publicly accessible HTTPS URLs in a production deployment.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, Tailwind CSS, Recharts |
| Authentication/training API | Node.js, Express, JWT, Mongoose |
| Analytics API | Python, FastAPI, Uvicorn |
| Data processing | PySpark, Python, Pandas |
| Database | MongoDB Atlas |
| AI assistant | Groq API (model availability subject to account access) |
| Frontend deployment | Vercel |

## Repository structure

The GitHub repository includes an outer `caregiver-training-platform/` directory:

```text
caregiver-training-platform/
├── backend/                      # Express API, models, training and auth routes
├── frontend/                     # React/Vite app and analytics dashboard
├── database/                     # Database-related scripts/schema
└── data-platform/
    ├── api/main.py               # FastAPI analytics and chat API
    ├── data_generator/
    │   ├── generate_raw_data.py
    │   └── build_sample_exports.py
    ├── pipelines/etl_to_mongodb.py
    └── spark/etl_pipeline.py
```

Raw data, generated exports, `.env` files, and local Python virtual environments are intentionally excluded from Git.

## Getting started locally

### Prerequisites

- Node.js **22.12+** (or another version supported by the installed Vite release) and npm
- Python with the dependencies required by the data platform
- Java compatible with your installed PySpark version
- A MongoDB Atlas cluster and an authorized database user
- A Groq API key **only** if you want to use CareBot

### 1. Clone the repository

```bash
git clone git@github.com:DarshanGaviyappa/caregiver-training-platform.git
cd caregiver-training-platform/caregiver-training-platform
```

For HTTPS cloning, replace the clone URL with `https://github.com/DarshanGaviyappa/caregiver-training-platform.git`.

### 2. Configure the Express backend

```bash
cd backend
npm install
```

Create `backend/.env` **locally**, using your own values:

```dotenv
PORT=5001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://<username>:<url-encoded-password>@<cluster-host>/caregiver_training
JWT_SECRET=<unique-long-random-secret>
JWT_EXPIRES_IN=7d
```

Start it:

```bash
npm run dev
```

Express is expected at `http://localhost:5001`. Depending on the implementation, `/` may return 404; use an actual `/api/...` route to test it.

### 3. Run the React frontend

Open a **second terminal** from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The frontend uses `VITE_API_URL` for the Express API **if the environment-aware URL change has been applied**. In local development, the intended API base URL is `http://localhost:5001/api`.

You can create `frontend/.env.local`:

```dotenv
VITE_API_URL=http://localhost:5001/api
```

**Note:** The analytics dashboard and CareBot may require a **separate** FastAPI URL on port 8001. Some existing frontend requests may still be routed through the Express URL; verify those calls before treating the full analytics UI as integrated.

### 4. Run the FastAPI analytics service

Open a **third terminal** from the project root:

```bash
cd data-platform
python3 -m venv .venv
source .venv/bin/activate
```

Install the Python packages required by `api/main.py` and the ETL scripts (for example FastAPI, Uvicorn, PyMongo, python-dotenv, Pandas, PySpark and Groq). If a maintained `requirements.txt` is added, use `pip install -r requirements.txt` instead.

Create `data-platform/.env` locally:

```dotenv
MONGODB_URI=mongodb+srv://<username>:<url-encoded-password>@<cluster-host>/caregiver_training
GROQ_API_KEY=<your-own-groq-key>
ENVIRONMENT=development
```

Start the service:

```bash
python3 -m uvicorn api.main:app --reload --port 8001
```

Open the interactive API documentation at `http://localhost:8001/docs`.

### 5. Generate data and run ETL (optional)

From the `data-platform/` directory, with the virtual environment activated:

```bash
python3 data_generator/generate_raw_data.py
python3 pipelines/etl_to_mongodb.py
python3 spark/etl_pipeline.py
```

**Check script settings and output paths before executing them.** These scripts may write or replace MongoDB collections and generated export files. Use a development database and synthetic records.

## Sample pipeline results

The development transcript reported the following results from a successful PySpark 4.0.5 run. These are **historical development-run figures**, not guarantees for every new run:

| Metric | Reported value |
| --- | ---: |
| Clean patient records | 300 |
| Vitals records | 18,013 |
| Visit records | 9,939 |
| Patient-vitals fact rows | 300 |
| Caregiver-performance fact rows | 12 |
| Patient dimension rows | 300 |
| Approximate pipeline duration | 36 seconds |

The three input domains represent approximately **28,252 synthetic patient/vital/visit records** combined; they are not 28,252 distinct patients. Reported record counts and processing time should be remeasured in your environment before being used as benchmarks.

## Data-quality and modeling approach

The PySpark pipeline is designed to cover:
- Missing-field profiling, duplicate detection, and outlier/range checks
- Cleaning invalid numeric vital-sign entries such as `N/A` or empty strings
- Fact/dimension transformations for patient monitoring and caregiver performance
- Data-quality report generation

For Spark 4.x, use `try_cast` for malformed numeric inputs rather than relying on a plain strict cast. Validate the currently committed ETL implementation before making claims about its robustness.

## Deployment

### Frontend — Vercel

The React frontend has been deployed to Vercel. Because the GitHub repository contains a nested project folder, use these settings:

| Vercel setting | Value |
| --- | --- |
| Root Directory | `caregiver-training-platform/frontend` |
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

Configure `VITE_API_URL` with your **actual public HTTPS Express backend API base URL**, including `/api` (for example, `https://<your-backend-host>/api`). Rebuild/redeploy after changing Vite environment variables.

### APIs — separate deployment required

- Deploy Express independently, configure MongoDB credentials server-side, and allow the Vercel origin in CORS.
- Deploy FastAPI independently if live analytics and CareBot are required.
- Do **not** use `localhost` in production browser-facing API URLs.
- Do **not** expose `MONGODB_URI`, `JWT_SECRET`, or `GROQ_API_KEY` as `VITE_` variables; Vite browser variables are public.

**Current caveat:** A successful Vercel frontend build does not prove that login, analytics, or AI chat work on the live site until both APIs are deployed and connected.

## Security and responsible use

- Never commit `.env` files, credentials, real patient records, or production database exports.
- Rotate any previously exposed MongoDB passwords, Groq keys, and JWT secrets.
- Review Git history and GitHub deployment settings before making the repository public.
- Use synthetic datasets for demonstrations and screenshots.
- Do not rely on the risk-scoring or CareBot features for clinical decisions.

## Roadmap

- [x] Build training frontend and Express backend
- [x] Add synthetic-data generation and ETL scripts
- [x] Add PySpark and FastAPI analytics source code
- [x] Add React analytics dashboard source code
- [x] Publish source code to GitHub
- [ ] Confirm production Express/FastAPI deployment and frontend API routing
- [ ] Add pinned Python requirements, automated tests, and CI checks
- [ ] Add Airflow orchestration and repeatable pipeline scheduling
- [ ] Improve observability, data-quality tests, and performance measurements

## License

No license has been specified. All rights are reserved unless a license is added by the repository owner.

---

**Project:** [DarshanGaviyappa/caregiver-training-platform](https://github.com/DarshanGaviyappa/caregiver-training-platform)
