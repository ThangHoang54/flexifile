from fastapi import APIRouter, Depends, File, Form, UploadFile

# Presentation Tier
from app.presentation.api.dependencies.common import verify_content_length
from app.presentation.api.routes.common import build_format_paths
from app.presentation.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse, GlobalSuccessResponse

# Business Tier
from app.business.managers.conversion_manager import ConversionManager

# Infrastructure Tier
from app.infrastructure.converters.document import DocumentConverter

router = APIRouter(tags=["Document"])
converter = DocumentConverter()
SUPPORTED = converter.supported_targets


@router.get(
    "/formats/document", 
    response_model=GlobalSuccessResponse[SupportedFormatsResponse]
)
async def list_document_formats() -> GlobalSuccessResponse[SupportedFormatsResponse]:
    data = SupportedFormatsResponse(
        category=ConversionCategory.document,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.document, SUPPORTED),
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
    # Delegate everything to the Business Tier
    result = await ConversionManager.process_file(
        file=input_file,
        target_format=target_format,
        category=ConversionCategory.document.value
    )
    # Return the success model
    return GlobalSuccessResponse(
        data=ConversionResponse(**result), 
        message="Conversion completed successfully"
    )