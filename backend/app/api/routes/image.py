from fastapi import APIRouter, Depends, File, Form, UploadFile

from app.api.dependencies.common import verify_content_length
from app.api.routes.common import build_format_paths, handle_conversion_request
from app.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse
from app.services.converters.image import ImageConverter

router = APIRouter(tags=["Image"])
converter = ImageConverter()
SUPPORTED = converter.supported_targets


@router.get("/formats/image", response_model=SupportedFormatsResponse)
async def list_image_formats() -> SupportedFormatsResponse:
    return SupportedFormatsResponse(
        category=ConversionCategory.image,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.image, SUPPORTED),
    )


@router.post(
    "/convert/image",
    response_model=ConversionResponse,
    dependencies=[Depends(verify_content_length)],
)
async def convert_image(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> ConversionResponse:
    return await handle_conversion_request(
        ConversionCategory.image, converter, input_file, target_format
    )
