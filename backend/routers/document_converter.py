from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import FileResponse
from services.document_utils import convert_docx_to_pdf, convert_pdf_to_docx, convert_pdf_to_epub, convert_txt_to_markdown, convert_docx_to_txt, convert_txt_to_docx, convert_pdf_to_txt, convert_txt_to_pdf, convert_docx_to_markdown, convert_markdown_to_docx, convert_pdf_to_markdown, convert_markdown_to_pdf, convert_markdown_to_html, convert_html_to_markdown, convert_html_to_txt, convert_html_to_pdf, convert_odt_to_docx, convert_odt_to_pdf, convert_rtf_to_markdown, convert_rtf_to_pdf, convert_rtf_to_txt, convert_epub_to_markdown, convert_epub_to_pdf, convert_mobi_to_epub, convert_mobi_to_pdf, convert_tex_to_pdf, convert_pptx_to_pdf, convert_mdx_to_pdf, convert_mdx_to_html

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

@router_document.post("/pdf-to-epub") # check
async def pdf_to_epub(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pdf_to_epub(input_file, background_tasks)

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
@router_document.post("/markdown-to-html") # check
async def md_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_html(input_file, background_tasks)

@router_document.post("/markdown-to-docx") # check
async def md_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_docx(input_file, background_tasks)

@router_document.post("/markdown-to-pdf") # check
async def md_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_markdown_to_pdf(input_file, background_tasks)

# ============ HTML =============== #

@router_document.post("/html-to-pdf")
async def html_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_html_to_pdf(input_file, background_tasks)

@router_document.post("/html-to-markdown")
async def html_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_html_to_markdown(input_file, background_tasks)

@router_document.post("/html-to-txt")
async def html_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_html_to_txt(input_file, background_tasks)

# ============ ODT =============== #

@router_document.post("/odt-to-pdf")
async def odt_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_odt_to_pdf(input_file, background_tasks)

@router_document.post("/odt-to-docx")
async def odt_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_odt_to_docx(input_file, background_tasks)

# ============ RTF =============== #

@router_document.post("/rtf-to-pdf")
async def rtf_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_rtf_to_pdf(input_file, background_tasks)

@router_document.post("/rtf-to-markdown")
async def rtf_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_rtf_to_markdown(input_file, background_tasks)

@router_document.post("/rtf-to-txt")
async def rtf_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_rtf_to_txt(input_file, background_tasks)

# ============ EPUB =============== #

@router_document.post("/epub-to-pdf")
async def epub_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_epub_to_pdf(input_file, background_tasks)

@router_document.post("/epub-to-markdown")
async def epub_to_md(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_epub_to_markdown(input_file, background_tasks)

# ============ MOBI =============== #

@router_document.post("/mobi-to-pdf")
async def mobi_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mobi_to_pdf(input_file, background_tasks)

@router_document.post("/mobi-to-epub")
async def mobi_to_epub(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mobi_to_epub(input_file, background_tasks)

# ============ TEX =============== #

@router_document.post("/tex-to-pdf")
async def tex_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_tex_to_pdf(input_file, background_tasks)

# ============ PPTX =============== #

@router_document.post("/pptx-to-pdf")
async def pptx_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_pptx_to_pdf(input_file, background_tasks)

# ============ MDX =============== #

@router_document.post("/mdx-to-pdf")
async def mdx_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mdx_to_pdf(input_file, background_tasks)

@router_document.post("/mdx-to-html")
async def mdx_to_html(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None) -> FileResponse:
    return await convert_mdx_to_html(input_file, background_tasks)
