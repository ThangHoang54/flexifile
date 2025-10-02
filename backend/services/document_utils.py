import os
import tempfile
from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
import docx2pdf
from pdf2docx import Converter

router = APIRouter()

def cleanup_file(path: str):
    """Delete temporary file safely"""
    try:
        if os.path.exists(path):
            os.remove(path)
    except Exception:
        pass  # ignore errors


@router.post("/docx-to-pdf")
async def convert_docx_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """
    Converts a DOCX file to PDF and returns it as a downloadable response.
    """
    if not input_file.filename.lower().endswith('.docx'):
        raise HTTPException(status_code=400, detail="Input file must be a .docx file.")
    
    docx_content = await input_file.read()

    # Create temporary input/output files
    with tempfile.NamedTemporaryFile(suffix=".docx", delete=False) as temp_docx:
        temp_docx.write(docx_content)
        temp_docx_path = temp_docx.name

    temp_pdf_path = tempfile.NamedTemporaryFile(suffix=".pdf", delete=False).name

    try:
        # Convert DOCX → PDF
        docx2pdf.convert(temp_docx_path, temp_pdf_path)

        # Schedule cleanup after response is sent
        background_tasks.add_task(cleanup_file, temp_docx_path)
        background_tasks.add_task(cleanup_file, temp_pdf_path)

        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.replace(".docx", ".pdf")
        )
    except Exception as e:
        cleanup_file(temp_docx_path)
        cleanup_file(temp_pdf_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")


@router.post("/pdf-to-docx")
async def convert_pdf_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """
    Converts a PDF file to DOCX and returns it as a downloadable response.
    """
    if not input_file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Input file must be a .pdf file.")

    pdf_content = await input_file.read()

    # Create temp PDF input file
    with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as temp_pdf:
        temp_pdf.write(pdf_content)
        temp_pdf_path = temp_pdf.name

    temp_docx_path = tempfile.NamedTemporaryFile(suffix=".docx", delete=False).name

    try:
        # Convert PDF → DOCX
        cv = Converter(temp_pdf_path)
        cv.convert(temp_docx_path, start=0, end=None)
        cv.close()

        # Schedule cleanup after response is sent
        background_tasks.add_task(cleanup_file, temp_pdf_path)
        background_tasks.add_task(cleanup_file, temp_docx_path)

        return FileResponse(
            temp_docx_path,
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            filename=input_file.filename.replace(".pdf", ".docx")
        )
    except Exception as e:
        cleanup_file(temp_pdf_path)
        cleanup_file(temp_docx_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")