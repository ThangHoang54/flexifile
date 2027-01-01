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

router = APIRouter(tags=["Data"])


@router.get(
    "/formats/data",
    response_model=GlobalSuccessResponse[SupportedFormatsResponse],
)
async def list_data_formats() -> GlobalSuccessResponse[SupportedFormatsResponse]:
    service = get_conversion_service()
    supported = service.get_supported_formats(ConversionCategory.data.value)
    data = SupportedFormatsResponse(
        category=ConversionCategory.data,
        supported=supported,
        paths=build_format_paths(ConversionCategory.data, supported),
    )
    return GlobalSuccessResponse(data=data, message="Data formats retrieved successfully")


@router.post(
    "/convert/data",
    response_model=GlobalSuccessResponse[ConversionResponse],
    dependencies=[Depends(verify_content_length)],
)
async def convert_data(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> GlobalSuccessResponse[ConversionResponse]:
    service = get_conversion_service()
    result = await service.submit_conversion(
        file=input_file,
        target_format=target_format,
        category=ConversionCategory.data.value,
    )
    return GlobalSuccessResponse(
        data=ConversionResponse(**result),
        message="Data conversion job successfully started.",
    )
