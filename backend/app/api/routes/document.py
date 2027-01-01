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

router = APIRouter(tags=["Document"])


@router.get(
    "/formats/document",
    response_model=GlobalSuccessResponse[SupportedFormatsResponse],
)
async def list_document_formats() -> GlobalSuccessResponse[SupportedFormatsResponse]:
    service = get_conversion_service()
    supported = service.get_supported_formats(ConversionCategory.document.value)
    data = SupportedFormatsResponse(
        category=ConversionCategory.document,
        supported=supported,
        paths=build_format_paths(ConversionCategory.document, supported),
    )
    return GlobalSuccessResponse(data=data, message="Formats retrieved successfully")


@router.post(
    "/convert/document",
    response_model=GlobalSuccessResponse[ConversionResponse],
    dependencies=[Depends(verify_content_length)],
)
async def convert_document(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> GlobalSuccessResponse[ConversionResponse]:
    service = get_conversion_service()
    result = await service.submit_conversion(
        file=input_file,
        target_format=target_format,
        category=ConversionCategory.document.value,
    )
    return GlobalSuccessResponse(
        data=ConversionResponse(**result),
        message="Conversion completed successfully",
    )
