# 🛠️ Setup Guide

<p>
  <img src="https://img.shields.io/badge/Node.js-≥18-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js ≥18"/>
  <img src="https://img.shields.io/badge/Python-≥3.10-3776ab?style=flat-square&logo=python&logoColor=white" alt="Python ≥3.10"/>
  <img src="https://img.shields.io/badge/Docker-supported-2496ed?style=flat-square&logo=docker&logoColor=white" alt="Docker"/>
</p>

## 📋 Prerequisites

- Python 3.10
- Node.js 18+
- Docket + Docker Compose

## 🐳 Option A — Docker (Recommended)

```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
docker compose up --build
```

## 🔧 Option B — Manual Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ThangHoang54/FlexiFile.git
cd FlexiFile
```

### 2️⃣ Backend Setup (FastAPI)

Navigate to the backend directory and install dependencies:
```bash
cd backend
python -m venv venv (`macOS`: python3 -m venv venv) # Create and activate a virtual environment
.\venv\Scripts\Activate.ps1 (`macOS`: source venv/bin/activate)
pip install -r .\requirements.txt (`macOS`: pip install -r requirements.txt)  # Install Python dependencies
playwright install
deactivate # Close virtual environment
```

Create a `.env` file inside `backend/` and populate with the following:
```text
ALLOWED_ORIGINS=http://localhost:3000
GUNICORN_MAX_REQUESTS=200

EMAILJS_SERVICE_ID=your_emailjs_service_id
EMAILJS_TEMPLATE_ID=your_emailjs_template_id
EMAILJS_PUBLIC_KEY=your_emailjs_public_key
EMAILJS_PRIVATE_KEY=your_private_key_here

GROQ_API_KEY=your_groq_key
```

Start the backend development server:
```bash
python .\main.py
```

> The server runs on `http://localhost:8001` by default.
> API documentation is available at `http://localhost:8001/docs` once the server is running.

### 3️⃣ Frontend Setup (React + Tailwind)
Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
npm install
npm run dev
```

Create a `.env` file inside `backend/` and populate with the following:
```text
VITE_API_KEY_CLOUDINARY=your_api_key_cloudinary
VITE_API_SECRET_CLOUDINARY=your_api_secret_cloudinary
VITE_CLOUDINARY_BASE=https://res.cloudinary.com/sample/image/upload/

VITE_BACKEND_BASEURL=your_deploy_backend_url/api
VITE_BACKEND_DEPLOY_BASEURL=your_deploy_backend_url/api
VITE_BACKEND_LOCAL_BASEURL=http://localhost:8001/api
```

> The frontend runs on `http://localhost:3000`.
> Ensure this matches the CLIENT_URL value in the backend .env file to prevent CORS issues.

<p align="center">
  <sub>← <a href="../README.md">Back to README</a> · <a href="FORMATS.md">📋 View Supported Formats</a></sub>
</p>