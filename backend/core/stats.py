from fastapi import APIRouter
from fastapi.responses import JSONResponse

router = APIRouter()
total_conversions = 0

@router.get("/stats")
async def get_stats():
    return {"total_conversions": total_conversions}

def increment_conversion():
    global total_conversions
    total_conversions += 1
