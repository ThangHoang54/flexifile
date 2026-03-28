from fastapi import APIRouter, Depends, File, Form, UploadFile

from app.api.dependencies.common import verify_content_length
from app.api.routes.common import build_format_paths, handle_conversion_request
from app.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse
from app.services.converters.media import MediaConverter

router = APIRouter(tags=["Media"])
converter = MediaConverter()
SUPPORTED = converter.supported_targets


@router.get("/formats/media", response_model=SupportedFormatsResponse)
async def list_media_formats() -> SupportedFormatsResponse:
    return SupportedFormatsResponse(
        category=ConversionCategory.media,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.media, SUPPORTED),
    )


@router.post(
    "/convert/media",
    response_model=ConversionResponse,
    dependencies=[Depends(verify_content_length)],
)
async def convert_media(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> ConversionResponse:
    return await handle_conversion_request(
        ConversionCategory.media, converter, input_file, target_format
    )
