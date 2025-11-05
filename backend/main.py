from fastapi import FastAPI
from routers import router_document, router_image, router_media, router_archive, router_data
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings
import subprocess
from pathlib import Path

app = FastAPI()

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins= settings.ALLOWED_ORIGINS, # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router_document, prefix="/convert")
app.include_router(router_image, prefix="/convert")
app.include_router(router_media, prefix="/convert")
app.include_router(router_archive, prefix="/convert")
app.include_router(router_data, prefix="/convert")

# --- Install Playwright browsers at runtime ---
@app.on_event("startup")
async def install_playwright_browsers():
    """Ensure Playwright browsers are installed when the server starts."""
    try:
        browser_dir = Path.home() / ".cache/ms-playwright"
        if not browser_dir.exists() or not any(browser_dir.iterdir()):
            print("Installing Playwright browsers (runtime)...")
            # -- Render-safe command (no root required)
            subprocess.run(["playwright", "install", "chromium"], check=True)
            print("Playwright Chromium installed successfully.")
        else:
            print("Playwright browsers already installed — skipping.")
    except Exception as e:
        print(f"Playwright install skipped or failed: {e}")
# -------------------------------------------------

if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.environ.get("PORT",8001)) # use platform port or default 8001
    uvicorn.run("main:app", host="0.0.0.0", port=port) # reload=True