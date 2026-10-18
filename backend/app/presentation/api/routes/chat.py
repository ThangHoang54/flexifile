from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.presentation.schemas.chat import ChatRequest
from app.business.managers.chat_manager import generate_chat_stream

router = APIRouter(tags=["Chatbot"])

@router.post("", response_class=StreamingResponse)
async def chat_endpoint(request: ChatRequest):
    # Convert Pydantic models to dicts for the Groq client
    messages = [
        {
            "role": msg.role, 
            "content": msg.content
        } for msg in request.messages]
    
    return StreamingResponse(
        generate_chat_stream(messages), 
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache",
                 "Connection": "keep-alive",
                 "X-Accel-Buffering": "no" # Disable buffering for Nginx
                }
    )