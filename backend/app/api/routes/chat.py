from fastapi import APIRouter
from fastapi.responses import StreamingResponse

from app.schemas.chat import ChatRequest
from app.services import generate_chat_stream

router = APIRouter(tags=["Chatbot"])


@router.post("", response_class=StreamingResponse)
async def chat_endpoint(request: ChatRequest):
    messages = [{"role": msg.role, "content": msg.content} for msg in request.messages]
    return StreamingResponse(
        generate_chat_stream(messages),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )
