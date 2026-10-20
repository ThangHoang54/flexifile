import json
from typing import AsyncGenerator
from groq import AsyncGroq
from app.core.config import settings
from app.core.exceptions import ConversionError

client = AsyncGroq(
    api_key=settings.GROQ_API_KEY,
    timeout=20.0 # Set a timeout for the Groq client to avoid hanging requests
)

async def stream_groq_chat(
        messages: list[dict], 
        model: str = "qwen/qwen3.8-27b",
        max_tokens: int = 250 
    ) -> AsyncGenerator[str, None]:
    try:
        stream = await client.chat.completions.create(
            messages=messages,
            model=model,
            stream=True,
            max_tokens=max_tokens
        )
        async for chunk in stream:
            content = chunk.choices[0].delta.content
            if content is not None:
                # Serialize the string into a structured JSON object
                payload = json.dumps({"content": content})
                yield f"data: {payload}\n\n"
    except Exception as exc:
        raise ConversionError(
            message="Chatbot failed to generate a response.",
            cause=str(exc)
        ) from exc