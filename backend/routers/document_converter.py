from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.document_utils import convert_docx_to_pdf, convert_pdf_to_docx

router_document = APIRouter()

# @router.post("/")
# async def convert_document(file: UploadFile, file_type: str = Form(...), file_end: str = Form(...)):
#     result = ""
#     if (file_type == "docx") & (file_end == "pdf"):
#         result = await convert_docx_to_pdf(file)
#     if (file_type == "pdf") & (file_end == "docx"):
#         result = await convert_pdf_to_docx(file)
#     else:
#         return {"error": "Unsupported file type"}

#     return {"result": result}

@router_document.post("/docx-to-pdf")
async def docx_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_docx_to_pdf(input_file, background_tasks)

@router_document.post("/pdf-to-docx")
async def pdf_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pdf_to_docx(input_file, background_tasks)