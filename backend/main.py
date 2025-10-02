from fastapi import FastAPI
from routers import router_document
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings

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

# @app.get("/root")
# async def read_root() -> dict:
#     return {"message": "Welcome to your todo list."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)