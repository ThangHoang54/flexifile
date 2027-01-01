from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

# Import from Core Facade
from app.core import settings, BaseAppException, API_PREFIX
from app.core.lifespan import lifespan
from app.core.logging import configure_logging

# Import Presentation Routes
from app.api.routes import (
    archive,
    chat,
    data,
    document,
    download,
    health,
    image,
    media,
    stats,
    subscribe,
)
from app.schemas.conversion import GlobalSuccessResponse
configure_logging()
app = FastAPI(title=settings.APP_NAME, version=settings.APP_VERSION, lifespan=lifespan)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global Exception Handler (Enforces API.md Failure Shape)
@app.exception_handler(BaseAppException)
async def app_exception_handler(request: Request, exc: BaseAppException):
    """
    Catches all business/infrastructure errors and formats them 
    to strictly match the Global API Convention failure shape.
    """
    # Map your custom error codes to standard HTTP status codes
    status_mapping = {
        "UNSUPPORTED_FORMAT": 422,
        "PAYLOAD_TOO_LARGE": 413,
        "NOT_FOUND": 404,
        "CONVERSION_FAILED": 500,
        "STORAGE_ERROR": 500,
        "SERVICE_UNAVAILABLE": 503,
        "TIMEOUT": 504,
    }
    status_code = status_mapping.get(exc.error_code, 400)

    # Build the exact shape required by API.md
    error_payload = {
        "error": exc.error_code,
        "message": exc.message,
    }
    
    # Only include optional fields if they exist
    if exc.cause:
        error_payload["cause"] = exc.cause
    if exc.valid_example:
        error_payload["valid_example"] = exc.valid_example

    return JSONResponse(status_code=status_code, content=error_payload)

# Include API Routers
app.include_router(health.router, prefix=API_PREFIX)
app.include_router(stats.router, prefix=API_PREFIX)
app.include_router(document.router, prefix=API_PREFIX)
app.include_router(image.router, prefix=API_PREFIX)
app.include_router(media.router, prefix=API_PREFIX)
app.include_router(archive.router, prefix=API_PREFIX)
app.include_router(data.router, prefix=API_PREFIX)
app.include_router(download.router, prefix=API_PREFIX)
app.include_router(subscribe.router, prefix=API_PREFIX)
app.include_router(chat.router, prefix=API_PREFIX + "/chat")

@app.get("/")
async def root():
    return GlobalSuccessResponse(
        data={"service": "FlexiFile Backend API", "status": "running"},
        message="Backend server is fully operational."
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
    )
