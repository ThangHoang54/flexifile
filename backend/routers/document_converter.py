from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.document_utils import convert_docx_to_pdf, convert_pdf_to_docx, convert_markdown_to_txt, convert_txt_to_markdown, convert_docx_to_txt, convert_txt_to_docx, convert_pdf_to_txt, convert_txt_to_pdf, convert_docx_to_markdown, convert_markdown_to_docx, convert_pdf_to_markdown, convert_markdown_to_pdf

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

@router_document.post("/txt-to-markdown")
async def txt_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_txt_to_markdown(input_file, background_tasks)

@router_document.post("/markdown-to-txt")
async def md_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_txt(input_file, background_tasks)

@router_document.post("/docx-to-txt")
async def docx_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_docx_to_txt(input_file, background_tasks)

@router_document.post("/txt-to-docx")
async def txt_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_txt_to_docx(input_file, background_tasks)

@router_document.post("/txt-to-pdf")
async def txt_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_txt_to_pdf(input_file, background_tasks)

@router_document.post("/pdf-to-txt")
async def pdf_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pdf_to_txt(input_file, background_tasks)

@router_document.post("/docx-to-markdown")
async def docx_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_docx_to_markdown(input_file, background_tasks)

@router_document.post("/markdown-to-docx")
async def md_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_docx(input_file, background_tasks)

@router_document.post("/markdown-to-pdf")
async def md_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_pdf(input_file, background_tasks)

@router_document.post("/pdf-to-markdown")
async def pdf_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pdf_to_markdown(input_file, background_tasks)