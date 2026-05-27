from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import archive, data, document, download, health, image, media
from app.core.config import settings
from app.core.constants import API_PREFIX
from app.core.lifespan import lifespan
from app.core.logging import configure_logging
from app.core.stats import router as router_stats

configure_logging()
app = FastAPI(title=settings.APP_NAME, version=settings.APP_VERSION, lifespan=lifespan)

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS, # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix=API_PREFIX)
app.include_router(router_stats, prefix=API_PREFIX)
app.include_router(document.router, prefix=API_PREFIX)
app.include_router(image.router, prefix=API_PREFIX)
app.include_router(media.router, prefix=API_PREFIX)
app.include_router(archive.router, prefix=API_PREFIX)
app.include_router(data.router, prefix=API_PREFIX)
app.include_router(download.router, prefix=API_PREFIX)

@app.get("/")
async def root():
    return {"status": "FlexiFile backend is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
    )
