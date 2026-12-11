# Data Quality Validation Framework: Frontend

React web interface for the [Data Quality Validation Framework](https://github.com/JaswanthRamN/Data_Quality_Validation_Framework_backend). Use it to sign in, upload datasets, run validations and review quality results from the FastAPI backend.

## Features

- **Authentication:** login with protected routes (`AuthContext`, `ProtectedRoute`)
- **Datasets:** upload files and manage datasets
- **Validation:** run validation checks against a dataset
- **Anomalies:** review flagged anomalous records
- **Reconciliation:** compare datasets and review differences
- **Metrics:** data-quality metrics overview
- **Logs:** validation and processing activity
- Async processing indicator for long-running jobs

## Tech stack

React 19 · React Router 7 · Axios · Vite

## Getting started

Prerequisites: Node.js 20+ and the [backend API](https://github.com/JaswanthRamN/Data_Quality_Validation_Framework_backend) running locally.

```bash
git clone https://github.com/JaswanthRamN/Data_Quality_Validation_Framework_frondend.git
cd Data_Quality_Validation_Framework_frondend
npm install
```

Point the app at your backend with a `.env` file in the project root:

```bash
VITE_API_BASE_URL=http://localhost:5000
```

Then run:

```bash
npm run dev       # start the dev server
npm run build     # production build
npm run preview   # preview the production build
```

## Project structure

```
src/
├── components/   # Navbar, FileUpload, ProtectedRoute, loading indicators
├── context/      # AuthContext (session and token handling)
├── pages/        # Home, Login, Datasets, Validation, Anomalies, Reconciliation, Metrics, Logs
├── services/     # apiClient, datasetService, metricsService (Axios)
└── styles/       # page and component styles
```

## Related

- Backend API: [Data_Quality_Validation_Framework_backend](https://github.com/JaswanthRamN/Data_Quality_Validation_Framework_backend)
