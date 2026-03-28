from fastapi import APIRouter, Depends, File, Form, UploadFile

from app.api.dependencies.common import verify_content_length
from app.api.routes.common import build_format_paths, handle_conversion_request
from app.schemas.conversion import ConversionCategory, ConversionResponse, SupportedFormatsResponse
from app.services.converters.data import DataConverter

router = APIRouter(tags=["Data"])
converter = DataConverter()
SUPPORTED = converter.supported_targets


@router.get("/formats/data", response_model=SupportedFormatsResponse)
async def list_data_formats() -> SupportedFormatsResponse:
    return SupportedFormatsResponse(
        category=ConversionCategory.data,
        supported=SUPPORTED,
        paths=build_format_paths(ConversionCategory.data, SUPPORTED),
    )


@router.post(
    "/convert/data",
    response_model=ConversionResponse,
    dependencies=[Depends(verify_content_length)],
)
async def convert_data(
    target_format: str = Form(...),
    input_file: UploadFile = File(...),
) -> ConversionResponse:
    return await handle_conversion_request(
        ConversionCategory.data, converter, input_file, target_format
    )
