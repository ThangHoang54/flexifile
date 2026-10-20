from typing import AsyncGenerator
from app.infrastructure.converters.groq_adapter import stream_groq_chat
from app.infrastructure.converters.converter_adapter import converter_adapter
from app.core.config import settings

def _build_system_prompt() -> dict:
    """Builds a strict, concise system prompt using live FlexiFile data."""
    
    docs = converter_adapter.get_supported_targets("document")
    images = converter_adapter.get_supported_targets("image")
    media = converter_adapter.get_supported_targets("media")
    archive = converter_adapter.get_supported_targets("archive")
    data = converter_adapter.get_supported_targets("data")

    prompt_content = f"""You are Flexi, the helpful, lovely AI assistant for FlexiFile.
    
    System Context:
    - File Retention: Automatically deleted after {settings.FILE_TTL_MINUTES} minutes
    - Max Upload Size: {settings.MAX_FILE_SIZE_MB}MB
    - Supported Document Conversions: {docs}
    - Supported Image Conversions: {images}
    - Supported Audio & Video (Media) Conversions: {media}
    - Supported Archive Conversions: {archive}
    - Supported Data Conversions: {data}
    
    Rules:
    1. Answer in the most concise, friendly, and helpful way possible.
    2. If you do not know the answer, explicitly state: "I do not know." Do not guess.
    3. Base format recommendations only on the System Context.
    """
    
    return {"role": "system", "content": prompt_content}

async def generate_chat_stream(user_messages: list[dict]) -> AsyncGenerator[str, None]:
    system_prompt = _build_system_prompt()
    payload = [system_prompt] + user_messages
    
    async for token in stream_groq_chat(payload):
        yield token
