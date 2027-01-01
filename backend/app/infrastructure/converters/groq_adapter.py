from __future__ import annotations

import json
from typing import AsyncGenerator

from groq import AsyncGroq

from app.core.config import settings
from app.core.exceptions import ConversionError, ServiceUnavailableError

_client: AsyncGroq | None = None


def _get_groq_client() -> AsyncGroq:
    global _client
    if not settings.groq_configured:
        raise ServiceUnavailableError(
            message="AI chat assistant is disabled or not configured.",
            cause="GROQ_API_KEY is not set.",
        )
    if _client is None:
        _client = AsyncGroq(
            api_key=settings.GROQ_API_KEY,
            timeout=20.0,
        )
    return _client


async def stream_groq_chat(
    messages: list[dict],
    model: str = "qwen/qwen3.8-27b",
    max_tokens: int = 250,
) -> AsyncGenerator[str, None]:
    client = _get_groq_client()
    try:
        stream = await client.chat.completions.create(
            messages=messages,
            model=model,
            stream=True,
            max_tokens=max_tokens,
        )
        async for chunk in stream:
            content = chunk.choices[0].delta.content
            if content is not None:
                payload = json.dumps({"content": content})
                yield f"data: {payload}\n\n"
    except ServiceUnavailableError:
        raise
    except Exception as exc:
        raise ConversionError(
            message="Chatbot failed to generate a response.",
            cause=str(exc),
        ) from exc
