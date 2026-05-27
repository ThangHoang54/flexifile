from fastapi import APIRouter, Depends, File, Form, UploadFile

from app.api.dependencies.common import verify_content_length
from app.api.routes.common import build_format_paths, handle_conversion_request
from app.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse
from app.services.converters.document import DocumentConverter

router = APIRouter(tags=["Document"])
converter = DocumentConverter()
SUPPORTED = converter.supported_targets


@router.get("/formats/document", response_model=SupportedFormatsResponse)
async def list_document_formats() -> SupportedFormatsResponse:
    return SupportedFormatsResponse(
        category=ConversionCategory.document,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.document, SUPPORTED),
    )


@router.post(
    "/convert/document",
    response_model=ConversionResponse,
    dependencies=[Depends(verify_content_length)],
)
async def convert_document(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> ConversionResponse:
    return await handle_conversion_request(
        ConversionCategory.document, converter, input_file, target_format
    )
