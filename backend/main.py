from fastapi import FastAPI
from routers import router_document, router_image, router_media, router_archive, router_data
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings
from core.stats import router as router_stats

app = FastAPI()

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins= settings.ALLOWED_ORIGINS, # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router_stats, prefix="")
app.include_router(router_document, prefix="/convert")
app.include_router(router_image, prefix="/convert")
app.include_router(router_media, prefix="/convert")
app.include_router(router_archive, prefix="/convert")
app.include_router(router_data, prefix="/convert")

@app.get("/")
async def root():
    return {"status": "FlexiFile backend is running"}

if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.environ.get("PORT",8001)) # use platform port or default 8001
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True) # reload=True