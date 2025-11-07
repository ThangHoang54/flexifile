from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.document_utils import convert_docx_to_pdf, convert_pdf_to_docx, convert_pdf_to_epub, convert_txt_to_markdown, convert_docx_to_txt, convert_txt_to_docx, convert_pdf_to_txt, convert_txt_to_pdf, convert_docx_to_markdown, convert_markdown_to_docx, convert_pdf_to_markdown, convert_markdown_to_pdf, convert_markdown_to_html, convert_html_to_markdown, convert_html_to_txt, convert_html_to_pdf, convert_odt_to_docx, convert_odt_to_pdf, convert_rtf_to_markdown, convert_rtf_to_txt, convert_epub_to_markdown, convert_epub_to_pdf, convert_mobi_to_epub, convert_mobi_to_pdf, convert_pptx_to_pdf, convert_mdx_to_pdf, convert_mdx_to_html
from core.stats import increment_conversion

router_document = APIRouter()

# ============ DOCX =============== #
@router_document.post("/docx-to-pdf") # check
async def docx_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_docx_to_pdf(background_tasks, input_file)

@router_document.post("/docx-to-txt") # checkv
async def docx_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_docx_to_txt(background_tasks, input_file)

@router_document.post("/docx-to-markdown") # check
async def docx_to_md(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_docx_to_markdown(background_tasks, input_file)

# ============ PDF =============== #
@router_document.post("/pdf-to-docx") # check
async def pdf_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_pdf_to_docx(background_tasks, input_file)

@router_document.post("/pdf-to-txt") # check
async def pdf_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_pdf_to_txt(background_tasks, input_file)

@router_document.post("/pdf-to-markdown") # check
async def pdf_to_md(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_pdf_to_markdown(background_tasks, input_file)

@router_document.post("/pdf-to-epub") # check
async def pdf_to_epub(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_pdf_to_epub(background_tasks, input_file)

# ============ TXT =============== #
@router_document.post("/txt-to-docx") # check
async def txt_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_txt_to_docx(background_tasks, input_file)

@router_document.post("/txt-to-pdf") # check
async def txt_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_txt_to_pdf(background_tasks, input_file)

@router_document.post("/txt-to-markdown") # check
async def txt_to_md(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_txt_to_markdown(background_tasks, input_file)

# ============ MD =============== #
@router_document.post("/markdown-to-html") # check
async def md_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_markdown_to_html(background_tasks, input_file)

@router_document.post("/markdown-to-docx") # check
async def md_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_markdown_to_docx(background_tasks, input_file)

@router_document.post("/markdown-to-pdf") # check
async def md_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_markdown_to_pdf(background_tasks, input_file)

# ============ HTML =============== #
@router_document.post("/html-to-pdf") # check
async def html_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_html_to_pdf(background_tasks, input_file)

@router_document.post("/html-to-markdown") # check
async def html_to_md(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_html_to_markdown(background_tasks, input_file)

@router_document.post("/html-to-txt") # check
async def html_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_html_to_txt(background_tasks, input_file)

# ============ ODT =============== #
@router_document.post("/odt-to-pdf") # pending
async def odt_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_odt_to_pdf(background_tasks, input_file)

@router_document.post("/odt-to-docx") # pending
async def odt_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_odt_to_docx(background_tasks, input_file)

# ============ RTF =============== #
@router_document.post("/rtf-to-markdown") # check
async def rtf_to_md(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_rtf_to_markdown(background_tasks, input_file)

@router_document.post("/rtf-to-txt") # check
async def rtf_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_rtf_to_txt(background_tasks, input_file)

# ============ EPUB =============== #
@router_document.post("/epub-to-pdf") # check
async def epub_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_epub_to_pdf(background_tasks, input_file)

@router_document.post("/epub-to-markdown") # check
async def epub_to_md(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_epub_to_markdown(background_tasks, input_file)

# ============ MOBI =============== #
@router_document.post("/mobi-to-pdf") # pending
async def mobi_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mobi_to_pdf(background_tasks, input_file)

@router_document.post("/mobi-to-epub") # pending
async def mobi_to_epub(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mobi_to_epub(background_tasks, input_file)

# ============ PPTX =============== #
@router_document.post("/pptx-to-pdf") # pending
async def pptx_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_pptx_to_pdf(background_tasks, input_file)

# ============ MDX =============== #
@router_document.post("/mdx-to-pdf") # check
async def mdx_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mdx_to_pdf(background_tasks, input_file)

@router_document.post("/mdx-to-html") # check
async def mdx_to_html(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)) -> FileResponse:
    increment_conversion()
    return await convert_mdx_to_html(background_tasks, input_file)
