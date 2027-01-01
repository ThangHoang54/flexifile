from fastapi import APIRouter, Depends, File, Form, UploadFile

from app.api.dependencies.common import verify_content_length
from app.api.routes.common import build_format_paths
from app.schemas.conversion import (
    ConversionCategory,
    ConversionResponse,
    GlobalSuccessResponse,
    SupportedFormatsResponse,
)
from app.services import get_conversion_service

router = APIRouter(tags=["Media"])


@router.get(
    "/formats/media",
    response_model=GlobalSuccessResponse[SupportedFormatsResponse],
)
async def list_media_formats() -> GlobalSuccessResponse[SupportedFormatsResponse]:
    service = get_conversion_service()
    supported = service.get_supported_formats(ConversionCategory.media.value)
    data = SupportedFormatsResponse(
        category=ConversionCategory.media,
        supported=supported,
        paths=build_format_paths(ConversionCategory.media, supported),
    )
    return GlobalSuccessResponse(data=data, message="Media formats retrieved successfully")


@router.post(
    "/convert/media",
    response_model=GlobalSuccessResponse[ConversionResponse],
    dependencies=[Depends(verify_content_length)],
)
async def convert_media(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> GlobalSuccessResponse[ConversionResponse]:
    service = get_conversion_service()
    result = await service.submit_conversion(
        file=input_file,
        target_format=target_format,
        category=ConversionCategory.media.value,
    )
    return GlobalSuccessResponse(
        data=ConversionResponse(**result),
        message="Media conversion job successfully started.",
    )
