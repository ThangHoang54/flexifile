FROM python:3.13-slim-bookworm

# Docker image optimization
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

# System dependencies for conversions + Python package builds
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    pkg-config \
    curl \
    ca-certificates \
    ffmpeg \
    pandoc \
    libreoffice-writer \
    libreoffice-impress \
    libreoffice-calc \
    libreoffice-draw \
    python3-uno \
    unoconv \
    calibre \
    inkscape \
    p7zip-full \
    unrar-free \
    fonts-dejavu \
    libheif-dev \
    libde265-dev \
    libcairo2-dev \
    libpango1.0-dev \
    libwebp-dev \
    libtiff5-dev \
    libopenexr-dev \
    libraw-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt /app/requirements.txt
RUN python -m pip install --upgrade pip && pip install -r /app/requirements.txt

# Install Playwright browser + OS deps required by Playwright
RUN python -m playwright install --with-deps chromium

COPY . /app

EXPOSE 8001
ENV PORT=8001

CMD ["gunicorn", "main:app", "-k", "uvicorn.workers.UvicornWorker", "--workers", "4", "--bind", "0.0.0.0:8001"]
