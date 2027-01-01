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

router = APIRouter(tags=["Archive"])


@router.get(
    "/formats/archive",
    response_model=GlobalSuccessResponse[SupportedFormatsResponse],
)
async def list_archive_formats() -> GlobalSuccessResponse[SupportedFormatsResponse]:
    service = get_conversion_service()
    supported = service.get_supported_formats(ConversionCategory.archive.value)
    data = SupportedFormatsResponse(
        category=ConversionCategory.archive,
        supported=supported,
        paths=build_format_paths(ConversionCategory.archive, supported),
    )
    return GlobalSuccessResponse(data=data, message="Archive formats retrieved successfully")


@router.post(
    "/convert/archive",
    response_model=GlobalSuccessResponse[ConversionResponse],
    dependencies=[Depends(verify_content_length)],
)
async def convert_archive(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> GlobalSuccessResponse[ConversionResponse]:
    service = get_conversion_service()
    result = await service.submit_conversion(
        file=input_file,
        target_format=target_format,
        category=ConversionCategory.archive.value,
    )
    return GlobalSuccessResponse(
        data=ConversionResponse(**result),
        message="Archive conversion job successfully started.",
    )
