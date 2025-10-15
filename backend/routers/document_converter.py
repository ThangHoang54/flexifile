from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.document_utils import convert_docx_to_pdf, convert_pdf_to_docx, convert_markdown_to_txt, convert_txt_to_markdown, convert_docx_to_txt, convert_txt_to_docx, convert_pdf_to_txt, convert_txt_to_pdf, convert_docx_to_markdown, convert_markdown_to_docx, convert_pdf_to_markdown, convert_markdown_to_pdf

router_document = APIRouter()

# ============ DOCX =============== #
@router_document.post("/docx-to-pdf") # check
async def docx_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_docx_to_pdf(input_file, background_tasks)

@router_document.post("/docx-to-txt") # checkv
async def docx_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_docx_to_txt(input_file, background_tasks)

@router_document.post("/docx-to-markdown") # check
async def docx_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_docx_to_markdown(input_file, background_tasks)

# ============ PDF =============== #
@router_document.post("/pdf-to-docx") # check
async def pdf_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pdf_to_docx(input_file, background_tasks)

@router_document.post("/pdf-to-txt") # check
async def pdf_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pdf_to_txt(input_file, background_tasks)

@router_document.post("/pdf-to-markdown") # check
async def pdf_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pdf_to_markdown(input_file, background_tasks)

# ============ TXT =============== #
@router_document.post("/txt-to-docx") # check
async def txt_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_txt_to_docx(input_file, background_tasks)

@router_document.post("/txt-to-pdf") # check
async def txt_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_txt_to_pdf(input_file, background_tasks)

@router_document.post("/txt-to-markdown") # check
async def txt_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_txt_to_markdown(input_file, background_tasks)


# ============ MD =============== #
@router_document.post("/markdown-to-txt")
async def md_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_txt(input_file, background_tasks)

@router_document.post("/markdown-to-docx") 
async def md_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_docx(input_file, background_tasks)

@router_document.post("/markdown-to-pdf") 
async def md_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_pdf(input_file, background_tasks)