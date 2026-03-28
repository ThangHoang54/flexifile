from fastapi import APIRouter, Depends, File, Form, UploadFile

from app.api.dependencies.common import verify_content_length
from app.api.routes.common import build_format_paths, handle_conversion_request
from app.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse
from app.services.converters.archive import ArchiveConverter

router = APIRouter(tags=["Archive"])
converter = ArchiveConverter()
SUPPORTED = converter.supported_targets


@router.get("/formats/archive", response_model=SupportedFormatsResponse)
async def list_archive_formats() -> SupportedFormatsResponse:
    return SupportedFormatsResponse(
        category=ConversionCategory.archive,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.archive, SUPPORTED),
    )


@router.post(
    "/convert/archive",
    response_model=ConversionResponse,
    dependencies=[Depends(verify_content_length)],
)
async def convert_archive(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> ConversionResponse:
    return await handle_conversion_request(
        ConversionCategory.archive, converter, input_file, target_format
    )
