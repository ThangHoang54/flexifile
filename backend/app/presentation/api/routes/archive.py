from fastapi import APIRouter, Depends, File, Form, UploadFile   

# Presentation Tier
from app.presentation.api.dependencies.common import verify_content_length
from app.presentation.api.routes.common import build_format_paths
from app.presentation.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse, GlobalSuccessResponse

# Business Tier
from app.business.managers.conversion_manager import ConversionManager

# Infrastructure Tier
from app.infrastructure.converters.archive import ArchiveConverter

router = APIRouter(tags=["Archive"])
converter = ArchiveConverter()
SUPPORTED = converter.supported_targets

@router.get("/formats/archive", response_model=GlobalSuccessResponse[SupportedFormatsResponse])
async def list_archive_formats() -> GlobalSuccessResponse[SupportedFormatsResponse]:
    data = SupportedFormatsResponse(
        category=ConversionCategory.archive,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.archive, SUPPORTED),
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
    
    result = await ConversionManager.process_file(
        file=input_file,
        target_format=target_format,
        category=ConversionCategory.archive.value
    )
    
    return GlobalSuccessResponse(
        data=ConversionResponse(**result),
        message="Archive conversion job successfully started."
    )