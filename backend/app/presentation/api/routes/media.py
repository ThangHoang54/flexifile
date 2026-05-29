from fastapi import APIRouter, Depends, File, Form, UploadFile

# Presentation Tier
from app.presentation.api.dependencies.common import verify_content_length
from app.presentation.api.routes.common import build_format_paths
from app.presentation.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse, GlobalSuccessResponse

# Business Tier
from app.business.managers.conversion_manager import ConversionManager

# Infrastructure Tier
from app.infrastructure.converters.media import MediaConverter

router = APIRouter(tags=["Media"])
converter = MediaConverter()
SUPPORTED = converter.supported_targets

@router.get("/formats/media", response_model=GlobalSuccessResponse[SupportedFormatsResponse])
async def list_media_formats() -> GlobalSuccessResponse[SupportedFormatsResponse]:
    data = SupportedFormatsResponse(
        category=ConversionCategory.media,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.media, SUPPORTED),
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
    
    result = await ConversionManager.process_file(
        file=input_file,
        target_format=target_format,
        category=ConversionCategory.media.value
    )
    
    return GlobalSuccessResponse(
        data=ConversionResponse(**result),
        message="Media conversion job successfully started."
    )