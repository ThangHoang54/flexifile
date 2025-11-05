import os
import tempfile
from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from support import cleanup_file, run_playwright_conversion, run_pandoc_conversion, run_unoconv_conversion, run_ebook_convert_conversion
import pdf2docx 
import docx2pdf
import pypandoc
import re
import traceback
from pypdf import PdfReader # New dependency for PDF->TXT
from fpdf import FPDF # New dependency for TXT->PDF
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.enums import TA_LEFT
import fitz 
import re
import asyncio
from markdown_it import MarkdownIt
from bs4 import BeautifulSoup

router = APIRouter()

# ============ DOCX =============== #
@router.post("/docx-to-pdf") # checked
async def convert_docx_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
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

@router.post("/docx-to-txt") # checked
async def convert_docx_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a DOCX file → TXT using pypandoc
    """
    if not input_file.filename.lower().endswith(".docx"):
        raise HTTPException(status_code=400, detail="Input file must be a .docx file.")

    try:
        # Save uploaded DOCX
        temp_docx_path = tempfile.NamedTemporaryFile(suffix=".docx", delete=False).name
        with open(temp_docx_path, "wb") as f:
            f.write(await input_file.read())

        temp_txt_path = tempfile.NamedTemporaryFile(suffix=".txt", delete=False).name

        # Convert using Pandoc
        pypandoc.convert_file(
            temp_docx_path,
            "plain",
            outputfile=temp_txt_path,
            extra_args=["--standalone"]
        )

        # Cleanup after response
        background_tasks.add_task(cleanup_file, temp_docx_path)
        background_tasks.add_task(cleanup_file, temp_txt_path)

        return FileResponse(
            temp_txt_path,
            media_type="text/plain",
            filename=input_file.filename.replace(".docx", ".txt")
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/docx-to-markdown") # checked
async def convert_docx_to_markdown(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a DOCX file → Markdown (.md)
    Uses pypandoc for accurate structure preservation.
    """
    if not input_file.filename.lower().endswith(".docx"):
        raise HTTPException(status_code=400, detail="Input file must be a .docx file.")

    try:
        # Save uploaded DOCX
        temp_docx_path = tempfile.NamedTemporaryFile(suffix=".docx", delete=False).name
        with open(temp_docx_path, "wb") as f:
            f.write(await input_file.read())

        temp_md_path = tempfile.NamedTemporaryFile(suffix=".md", delete=False).name

        # DOCX → Markdown
        pypandoc.convert_file(
            temp_docx_path,
            "md",
            outputfile=temp_md_path,
            extra_args=["--standalone"]
        )

        # Schedule cleanup
        background_tasks.add_task(cleanup_file, temp_docx_path)
        background_tasks.add_task(cleanup_file, temp_md_path)

        return FileResponse(
            temp_md_path,
            media_type="text/markdown",
            filename=input_file.filename.replace(".docx", ".md")
        )

    except Exception as e:
        cleanup_file(temp_docx_path)
        cleanup_file(temp_md_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

# ============ PDF =============== #
@router.post("/pdf-to-docx") # checked
async def convert_pdf_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a PDF file to DOCX and returns it as a downloadable response.
    """
    if not input_file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Input file must be a .pdf file.")

    pdf_content = await input_file.read()

    temp_pdf_path = ""
    temp_docx_path = ""

    try:
        # Create temp PDF input file
        with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as temp_pdf:
            temp_pdf.write(pdf_content)
            temp_pdf_path = temp_pdf.name

        # Create a name for the temp DOCX output file
        with tempfile.NamedTemporaryFile(suffix=".docx", delete=False) as temp_docx:
            temp_docx_path = temp_docx.name

        # --- Conversion ---
        print(f"--- Starting conversion: {temp_pdf_path} -> {temp_docx_path} ---")
        
        cv = pdf2docx.Converter(temp_pdf_path)
        try:
            # The conversion process writes to temp_docx_path
            cv.convert(temp_docx_path, start=0, end=None)
        finally:
            # Always close the converter
            cv.close()
            print(f"--- Conversion finished. Converter closed. ---")

        # Schedule cleanup after response is sent
        background_tasks.add_task(cleanup_file, temp_docx_path)
        background_tasks.add_task(cleanup_file, temp_pdf_path)

        # --- Return Response ---
        # We now use the 'background' parameter of FileResponse.
        # This task will run ONLY AFTER the file has been fully sent.
        return FileResponse(
            temp_docx_path,
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            filename=input_file.filename.replace(".pdf", ".docx"),
        )

    except Exception as e:
        # --- Error Handling ---
        print(f"--- ERROR during conversion: {e} ---") # Or use logging
        cleanup_file(temp_docx_path)
        cleanup_file(temp_pdf_path)
        
        # Re-raise the error as an HTTPException
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
@router.post("/pdf-to-txt") # checked
async def convert_pdf_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a PDF file to TXT using the pure Python library 'pypdf' for extraction.
    This avoids reliance on external system tools like Pandoc.
    """
    # 1. Validation
    if not input_file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Input file must be a .pdf file.")

    # 2. Initialize temporary path variables for cleanup scope
    temp_pdf_path = None
    temp_txt_path = None

    try:
        # Read file content
        pdf_content = await input_file.read()

        # Create temporary file paths
        fd_pdf, temp_pdf_path = tempfile.mkstemp(suffix=".pdf")
        fd_txt, temp_txt_path = tempfile.mkstemp(suffix=".txt")
        os.close(fd_txt) # Output file will be written via standard Python open/write

        # 3. Write PDF content to temporary file (pypdf can read from disk)
        with os.fdopen(fd_pdf, "wb") as f:
            f.write(pdf_content)

        # 4. Convert using pypdf
        reader = PdfReader(temp_pdf_path)
        extracted_text = ""
        for page in reader.pages:
            # Extract text and add two newlines for page separation
            extracted_text += page.extract_text() + "\n\n" 

        # 5. Write extracted text to temporary TXT file
        with open(temp_txt_path, "w", encoding="utf-8") as f:
            f.write(extracted_text)

        # 6. Schedule file cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_pdf_path)
            background_tasks.add_task(cleanup_file, temp_txt_path)

        # 7. Return File Response
        return FileResponse(
            temp_txt_path,
            media_type="text/plain",
            filename=input_file.filename.replace(".pdf", ".txt")
        )

    except Exception as e:
        # 🚨 DEBUGGING: Print the full traceback to the server console 🚨
        print("-" * 50)
        print("!!! PYTHON EXCEPTION TRACEBACK FOR /pdf-to-txt 500 ERROR !!!")
        traceback.print_exc() 
        print("-" * 50)
        
        # 8. Robust Error Handling and Cleanup
        if temp_pdf_path:
            cleanup_file(temp_pdf_path)
        if temp_txt_path:
            cleanup_file(temp_txt_path)
            
        raise HTTPException(status_code=500, detail=f"Conversion failed: {type(e).__name__}: {str(e)}")

@router.post("/pdf-to-markdown") # checked
async def convert_pdf_to_markdown(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts PDF to Markdown using PyMuPDF (fastest and most reliable)
    """
    if not input_file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Input file must be a .pdf file.")

    temp_pdf_path = None
    temp_md_path = None

    try:
        print(f"\n{'='*60}")
        print(f"PDF→Markdown: {input_file.filename}")
        print(f"{'='*60}")

        # Save PDF
        fd_pdf, temp_pdf_path = tempfile.mkstemp(suffix=".pdf")
        os.close(fd_pdf)
        
        pdf_content = await input_file.read()
        with open(temp_pdf_path, "wb") as f:
            f.write(pdf_content)
        print(f"✓ Saved PDF: {len(pdf_content)} bytes")

        # Create markdown file
        fd_md, temp_md_path = tempfile.mkstemp(suffix=".md")
        os.close(fd_md)

        # Extract text with PyMuPDF
        doc = fitz.open(temp_pdf_path)
        markdown_parts = []
        
        # Add header
        markdown_parts.append(f"# {input_file.filename.replace('.pdf', '')}\n\n")
        markdown_parts.append(f"*Converted from PDF - {doc.page_count} pages*\n\n")
        markdown_parts.append("---\n\n")

        # Extract text from each page
        for page_num in range(doc.page_count):
            print(f"Processing page {page_num + 1}/{doc.page_count}...")
            page = doc[page_num]
            
            # Get text
            text = page.get_text("text")
            
            if text.strip():
                markdown_parts.append(f"## Page {page_num + 1}\n\n")
                markdown_parts.append(text)
                markdown_parts.append("\n\n---\n\n")
        doc.close()

        # Combine and clean up
        markdown_content = "".join(markdown_parts)
        
        # Clean up formatting
        markdown_content = re.sub(r'\n{4,}', '\n\n\n', markdown_content)
        markdown_content = markdown_content.replace("\r\n", "\n")
        
        print(f"✓ Extracted {len(markdown_content)} characters")

        # Write to file
        with open(temp_md_path, "w", encoding="utf-8") as f:
            f.write(markdown_content)

        file_size = os.path.getsize(temp_md_path)
        print(f"✓ Written {file_size} bytes")

        if file_size == 0:
            raise RuntimeError("Generated markdown is empty")

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_pdf_path)
            background_tasks.add_task(cleanup_file, temp_md_path)

        print(f"✓ Conversion complete!")
        print(f"{'='*60}\n")

        return FileResponse(
            temp_md_path,
            media_type="text/markdown",
            filename=input_file.filename.replace(".pdf", ".md")
        )

    except ImportError:
        raise HTTPException(
            status_code=500,
            detail="PyMuPDF not installed. Run: pip install PyMuPDF"
        )
    except Exception as e:
        import traceback
        
        print("\n" + "!"*60)
        print(f"ERROR: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!"*60 + "\n")

        if temp_pdf_path:
            cleanup_file(temp_pdf_path)
        if temp_md_path:
            cleanup_file(temp_md_path)

        raise HTTPException(
            status_code=500,
            detail=f"Conversion failed: {str(e)}"
        )
    
@router.post("/pdf-to-epub") # checked
async def convert_pdf_to_epub(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a PDF file (.pdf) → ePub (.epub)
    This is a two-step process:
    1. PDF → Markdown (using PyMuPDF/fitz)
    2. Markdown → ePub (using pypandoc)
    """
    # 1. Validation
    if not input_file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Input file must be a .pdf file.")

    # 2. Initialize temp paths
    temp_pdf_path = None
    temp_md_path = None
    temp_epub_path = None
    base_filename = input_file.filename.rsplit('.', 1)[0]
    
    # Keep track of all files to clean up
    files_to_cleanup = []

    try:
        # === STEP 1: PDF -> Markdown (using PyMuPDF logic) ===
        
        print(f"\n{'='*60}")
        print(f"PDF→ePub (Step 1: PDF→MD): {input_file.filename}")
        print(f"{'='*60}")

        # Save PDF
        fd_pdf, temp_pdf_path = tempfile.mkstemp(suffix=".pdf")
        os.close(fd_pdf)
        files_to_cleanup.append(temp_pdf_path)
        
        pdf_content = await input_file.read()
        with open(temp_pdf_path, "wb") as f:
            f.write(pdf_content)
        print(f"✓ Saved PDF: {len(pdf_content)} bytes")

        # Create intermediate markdown file
        fd_md, temp_md_path = tempfile.mkstemp(suffix=".md")
        os.close(fd_md)
        files_to_cleanup.append(temp_md_path)

        # Extract text with PyMuPDF (logic from your /pdf-to-markdown)
        doc = fitz.open(temp_pdf_path)
        markdown_parts = []
        
        # Add a title page for the ePub
        markdown_parts.append(f"# {base_filename}\n\n")
        markdown_parts.append(f"*Converted from PDF - {doc.page_count} pages*\n\n")
        markdown_parts.append("---\n\n") # Horizontal rule

        # Extract text from each page
        for page_num in range(doc.page_count):
            page = doc[page_num]
            text = page.get_text("text") # Get plain text
            
            if text.strip():
                markdown_parts.append(text)
                # Add a separator between pages
                markdown_parts.append("\n\n---\n\n") 
        doc.close()

        # Combine and clean up
        markdown_content = "".join(markdown_parts)
        markdown_content = re.sub(r'\n{4,}', '\n\n\n', markdown_content)
        markdown_content = markdown_content.replace("\r\n", "\n")
        
        print(f"✓ Extracted {len(markdown_content)} characters to Markdown")

        # Write intermediate markdown file
        with open(temp_md_path, "w", encoding="utf-8") as f:
            f.write(markdown_content)

        # === STEP 2: Markdown -> ePub (using pypandoc) ===

        print(f"\n{'='*60}")
        print(f"PDF→ePub (Step 2: MD→ePub)")
        print(f"{'='*60}")

        # Create path for final ePub output
        fd_epub, temp_epub_path = tempfile.mkstemp(suffix=".epub")
        os.close(fd_epub)
        files_to_cleanup.append(temp_epub_path)

        # Convert the intermediate Markdown file to ePub
        pypandoc.convert_file(
            temp_md_path,    # <-- INPUT is now the .md file
            "epub",
            format="md",     # <-- Explicitly state input format is markdown
            outputfile=temp_epub_path,
            extra_args=[
                "--standalone", # Create a full, self-contained ePub
                "--toc",        # Generate a Table of Contents
                f"--metadata=title:{base_filename}" # Set ePub title metadata
            ]
        )
        
        print(f"✓ Converted Markdown to ePub: {temp_epub_path}")

        # 6. Schedule background cleanup for ALL temp files
        if background_tasks:
            for f_path in files_to_cleanup:
                background_tasks.add_task(cleanup_file, f_path)
        
        # 7. Return the generated ePub file
        return FileResponse(
            temp_epub_path,
            media_type="application/epub+zip",
            filename=f"{base_filename}.epub"
        )

    except Exception as e:
        # 8. Handle errors and perform immediate cleanup
        for f_path in files_to_cleanup:
            if f_path and os.path.exists(f_path):
                cleanup_file(f_path)
        
        # Consistent, detailed error logging
        print("\n" + "!" * 60)
        print(f"PDF→ePub Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        print("Traceback:")
        traceback.print_exc()
        print("!" * 60 + "\n")
        
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )

# ============ TXT =============== #
@router.post("/txt-to-docx") # checked
async def convert_txt_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a TXT file → DOCX using python-docx directly
    """
    if not input_file.filename.lower().endswith(".txt"):
        raise HTTPException(status_code=400, detail="Input file must be a .txt file.")

    temp_txt_path = None
    temp_docx_path = None

    try:
        # Read the uploaded file content
        txt_content = await input_file.read()
        
        # Decode with error handling for various encodings
        try:
            text = txt_content.decode('utf-8')
        except UnicodeDecodeError:
            try:
                text = txt_content.decode('latin-1')
            except UnicodeDecodeError:
                text = txt_content.decode('utf-8', errors='ignore')

        # Create DOCX using python-docx (no Pandoc dependency)
        from docx import Document
        from docx.shared import Pt
        
        doc = Document()
        
        # Split text into paragraphs and add to document
        paragraphs = text.split('\n')
        for para_text in paragraphs:
            if para_text.strip():  # Only add non-empty paragraphs
                p = doc.add_paragraph(para_text)
                # Optional: Set font
                for run in p.runs:
                    run.font.name = 'Calibri'
                    run.font.size = Pt(11)
            else:
                doc.add_paragraph()  # Preserve empty lines

        # Create temporary file for output
        fd_docx, temp_docx_path = tempfile.mkstemp(suffix=".docx")
        os.close(fd_docx)
        
        # Save document
        doc.save(temp_docx_path)

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_docx_path)
            background_tasks.add_task(cleanup_file, temp_txt_path)

        # Return File Response
        return FileResponse(
            temp_docx_path,
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            filename=input_file.filename.replace(".txt", ".docx")
        )

    except Exception as e:
        # Enhanced error logging
        import traceback
        import logging
        
        logger = logging.getLogger(__name__)
        logger.error("=" * 60)
        logger.error("TXT to DOCX Conversion Error")
        logger.error(f"File: {input_file.filename}")
        logger.error(f"Error Type: {type(e).__name__}")
        logger.error(f"Error Message: {str(e)}")
        logger.error("Full Traceback:")
        logger.error(traceback.format_exc())
        logger.error("=" * 60)
        
        # Also print to console
        print("\n" + "=" * 60)
        print("TXT to DOCX Conversion Error")
        traceback.print_exc()
        print("=" * 60 + "\n")

        # Cleanup on error
        if temp_docx_path and os.path.exists(temp_docx_path):
            cleanup_file(temp_docx_path)
            
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )
    
@router.post("/txt-to-pdf") # checked
async def convert_txt_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts TXT to PDF using ReportLab - more robust and feature-rich
    """
    if not input_file.filename.lower().endswith(".txt"):
        raise HTTPException(status_code=400, detail="Input file must be a .txt file.")

    temp_pdf_path = None

    try:
        # Read content
        txt_content = await input_file.read()
        
        # Decode with fallback
        for encoding in ['utf-8', 'utf-8-sig', 'latin-1', 'cp1252']:
            try:
                text = txt_content.decode(encoding)
                break
            except UnicodeDecodeError:
                continue
        else:
            text = txt_content.decode('utf-8', errors='ignore')

        # Create temp PDF file
        fd_pdf, temp_pdf_path = tempfile.mkstemp(suffix=".pdf")
        os.close(fd_pdf)

        # Create PDF document
        doc = SimpleDocTemplate(
            temp_pdf_path,
            pagesize=letter,
            rightMargin=72,
            leftMargin=72,
            topMargin=72,
            bottomMargin=72
        )

        # Get default styles
        styles = getSampleStyleSheet()
        
        # Create custom style for text content
        text_style = ParagraphStyle(
            'CustomText',
            parent=styles['Normal'],
            fontSize=11,
            leading=14,
            alignment=TA_LEFT,
            spaceAfter=6
        )

        # Build content
        story = []
        lines = text.splitlines()
        
        for line in lines:
            if line.strip():
                # Escape special XML characters for ReportLab
                escaped_line = (line
                    .replace('&', '&amp;')
                    .replace('<', '&lt;')
                    .replace('>', '&gt;')
                )
                para = Paragraph(escaped_line, text_style)
                story.append(para)
            else:
                # Add spacing for empty lines
                story.append(Spacer(1, 0.2*inch))

        # Build PDF
        doc.build(story)
        
        # Verify output
        if not os.path.exists(temp_pdf_path) or os.path.getsize(temp_pdf_path) == 0:
            raise RuntimeError("PDF generation failed - no output produced")

        # Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_pdf_path)

        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.replace(".txt", ".pdf")
        )

    except Exception as e:
        import traceback
        print("\n" + "!" * 60)
        print(f"TXT→PDF Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        print("Traceback:")
        traceback.print_exc()
        print("!" * 60 + "\n")

        if temp_pdf_path and os.path.exists(temp_pdf_path):
            cleanup_file(temp_pdf_path)
            
        raise HTTPException(
            status_code=500,
            detail=f"Conversion failed: {str(e)}"
        )
       
@router.post("/txt-to-markdown") # checked
async def convert_txt_to_markdown(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a TXT file → Markdown (.md)
    Each non-empty line becomes a blockquote.
    """
    # Validate file extension
    if not input_file.filename.lower().endswith(".txt"):
        raise HTTPException(status_code=400, detail="Input file must be a .txt file.")

    # Initialize for cleanup scope
    temp_md_path = None 

    try:
        # Read and decode content
        txt_content = await input_file.read()
        text = txt_content.decode("utf-8", errors="ignore") 

        # Convert text to Markdown blockquotes (> line)
        markdown_content = "\n".join(
            f"> {line.strip()}" if line.strip() else "" 
            for line in text.splitlines()
        )

        # Create temporary .md file (atomic)
        fd, temp_md_path = tempfile.mkstemp(suffix=".md") 
        
        # Write content and close file descriptor
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            f.write(markdown_content)

        # Schedule file deletion
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_md_path)

        # Return file response
        return FileResponse(
            temp_md_path,
            media_type="text/markdown",
            filename=input_file.filename.replace(".txt", ".md")
        )

    except Exception as e:
        # Cleanup on error
        if temp_md_path:
            cleanup_file(temp_md_path)
            
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
# ============ MD =============== #
@router.post("/markdown-to-docx") # checked
async def convert_markdown_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a Markdown (.md) file → DOCX
    Uses pypandoc for structured document generation.
    """
    if not input_file.filename.lower().endswith(".md"):
        raise HTTPException(status_code=400, detail="Input file must be a .md file.")

    try:
        # Save uploaded Markdown
        temp_md_path = tempfile.NamedTemporaryFile(suffix=".md", delete=False).name
        with open(temp_md_path, "wb") as f:
            f.write(await input_file.read())

        temp_docx_path = tempfile.NamedTemporaryFile(suffix=".docx", delete=False).name

        # Markdown → DOCX
        pypandoc.convert_file(
            temp_md_path,
            "docx",
            outputfile=temp_docx_path,
            extra_args=["--standalone"]
        )

        # Schedule cleanup
        background_tasks.add_task(cleanup_file, temp_md_path)
        background_tasks.add_task(cleanup_file, temp_docx_path)

        return FileResponse(
            temp_docx_path,
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            filename=input_file.filename.replace(".md", ".docx")
        )

    except Exception as e:
        cleanup_file(temp_md_path)
        cleanup_file(temp_docx_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")

@router.post("/markdown-to-pdf") # checked
async def convert_markdown_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)): 
    """
    Converts a Markdown (.md) file → PDF
    Uses a 2-step process:
    1. MD → HTML (with markdown-it-py)
    2. HTML → PDF (with Playwright's sync API in a separate thread)
    """
    if not input_file.filename.lower().endswith((".md", ".markdown")):
        raise HTTPException(status_code=400, detail="Input file must be a .md or .markdown file.")

    files_to_cleanup = []
    temp_pdf_path = None
    
    try:
        # 5. Read the file asynchronously
        md_content_bytes = await input_file.read()
        md_content = md_content_bytes.decode('utf-8')

        # === STEP 1: Markdown → HTML (Pure Python) ===
        print(f"MD→PDF Step 1 (MD→HTML) for {input_file.filename}")
        md = MarkdownIt("gfm-like")
        html_content = md.render(md_content)
        
        # Add some basic styling for the PDF
        html_with_style = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {{ 
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                    line-height: 1.6; 
                    padding: 2em; 
                    max-width: 800px; /* Optional: Constrain width */
                    margin: 0 auto;     /* Optional: Center content */
                }}
                pre {{ 
                    background-color: #f4f4f4; 
                    padding: 1em; 
                    border-radius: 5px; 
                    overflow-x: auto; 
                }}
                code {{ 
                    font-family: "Courier New", Courier, monospace; 
                }}
                blockquote {{ 
                    border-left: 5px solid #ccc; 
                    padding-left: 1em; 
                    margin-left: 0; 
                    color: #555;
                }}

                /* === NEW & IMPROVED TABLE STYLES === */
                table {{ 
                    border-collapse: collapse; 
                    width: 100%; 
                    margin-bottom: 1.5em; /* Space after table */
                    font-size: 0.95em;
                }}
                th, td {{ 
                    border: 1px solid #ddd; 
                    padding: 10px 12px; /* More padding */
                    text-align: left;    /* Align text left */
                }}
                th {{ 
                    background-color: #f2f2f2; 
                    font-weight: 600; /* Bolder header */
                }}
                /* "Zebra striping" for rows */
                tr:nth-child(even) {{ 
                    background-color: #f9f9f9; 
                }}
            </style>
        </head>
        <body>
            {html_content}
        </body>
        </html>
        """

        # 2. Create path for final PDF output
        temp_pdf = tempfile.NamedTemporaryFile(suffix=".pdf", delete=False)
        temp_pdf_path = temp_pdf.name
        files_to_cleanup.append(temp_pdf_path)
        temp_pdf.close() # Close handle

        # === STEP 2: HTML → PDF (with Playwright) ===
        
        # 6. Run the blocking function in a separate thread
        await asyncio.to_thread(
            run_playwright_conversion, 
            html_with_style, 
            temp_pdf_path
        )
        
        print(f"✓ Main thread received completion from Playwright")

        # 4. Schedule cleanup
        if background_tasks:
            for f_path in files_to_cleanup:
                background_tasks.add_task(cleanup_file, f_path)

        # 5. Return File Response
        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.replace(".md", ".pdf").replace(".markdown", ".pdf")
        )

    except Exception as e:
        # 6. Robust error handling
        print("\n" + "!" * 60)
        print(f"Markdown→PDF Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        print("Traceback:")
        traceback.print_exc()
        print("!" * 60 + "\n")

        # Clean up all temp files immediately on error
        for f_path in files_to_cleanup:
            if f_path and os.path.exists(f_path):
                cleanup_file(f_path)
            
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )
    
@router.post("/markdown-to-html") # checked
async def convert_markdown_to_html(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a Markdown (.md) file → HTML (.html)
    Uses pypandoc for accurate structure preservation.
    """
    # 1. Validation
    if not input_file.filename.lower().endswith((".md", ".markdown")):
        raise HTTPException(status_code=400, detail="Input file must be a .md or .markdown file.")

    # 2. Initialize temp paths
    temp_md_path = None
    temp_html_path = None
    base_filename = input_file.filename.rsplit('.', 1)[0]

    try:
        # 3. Save uploaded Markdown
        temp_md = tempfile.NamedTemporaryFile(suffix=".md", delete=False)
        temp_md_path = temp_md.name
        temp_md.write(await input_file.read())
        temp_md.close()

        # 4. Create path for HTML output
        temp_html = tempfile.NamedTemporaryFile(suffix=".html", delete=False)
        temp_html_path = temp_html.name
        temp_html.close()

        # 5. Markdown → HTML conversion
        pypandoc.convert_file(
            temp_md_path,
            "html",
            outputfile=temp_html_path,
            extra_args=[
                "--standalone",  # Create a full HTML doc (<html>, <head>, <body>)
                "--self-contained", # Embed assets like CSS (if any)
                f"--metadata=title:{base_filename}" # Set the HTML <title>
            ]
        )

        # 6. Schedule cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_md_path)
            background_tasks.add_task(cleanup_file, temp_html_path)

        # 7. Return File Response
        return FileResponse(
            temp_html_path,
            media_type="text/html",
            filename=f"{base_filename}.html"
        )

    except Exception as e:
        # 8. Error handling and cleanup
        if temp_md_path:
            cleanup_file(temp_md_path)
        if temp_html_path:
            cleanup_file(temp_html_path)

        # Consistent error logging
        print("\n" + "!" * 60)
        print(f"Markdown→HTML Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        print("Traceback:")
        traceback.print_exc()
        print("!" * 60 + "\n")
            
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )
    
# ============ HTML =============== #
@router.post("/html-to-pdf") # checked
async def convert_html_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an HTML (.html) file → PDF
    Uses Playwright for high-fidelity rendering.
    """
    if not input_file.filename.lower().endswith((".html", ".htm")):
        raise HTTPException(status_code=400, detail="Input file must be a .html or .htm file.")

    temp_pdf_path = None
    
    try:
        # 1. Read HTML content
        html_content_bytes = await input_file.read()
        html_content = html_content_bytes.decode('utf-8', errors='ignore')

        # 2. Create path for final PDF output
        temp_pdf = tempfile.NamedTemporaryFile(suffix=".pdf", delete=False)
        temp_pdf_path = temp_pdf.name
        temp_pdf.close() # Close handle

        # 3. Run Playwright conversion in a separate thread
        await asyncio.to_thread(
            run_playwright_conversion, 
            html_content, 
            temp_pdf_path
        )
        
        print(f"✓ HTML-to-PDF conversion complete for {input_file.filename}")

        # 4. Schedule cleanup
        background_tasks.add_task(cleanup_file, temp_pdf_path)

        # 5. Return File Response
        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.rsplit('.', 1)[0] + ".pdf"
        )

    except Exception as e:
        print("\n" + "!" * 60)
        print(f"HTML→PDF Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!" * 60 + "\n")

        if temp_pdf_path:
            cleanup_file(temp_pdf_path)
            
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )

@router.post("/html-to-markdown") # checked
async def convert_html_to_markdown(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an HTML file → Markdown (.md)
    Uses pypandoc.
    """
    if not input_file.filename.lower().endswith((".html", ".htm")):
        raise HTTPException(status_code=400, detail="Input file must be a .html or .htm file.")

    return await run_pandoc_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        input_format="html",
        output_format="md",
        output_suffix=".md",
        output_media_type="text/markdown"
    )

@router.post("/html-to-txt") # checked
async def convert_html_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an HTML file → TXT
    Uses BeautifulSoup to strip HTML tags and extract text.
    """
    if not input_file.filename.lower().endswith((".html", ".htm")):
        raise HTTPException(status_code=400, detail="Input file must be a .html or .htm file.")

    temp_txt_path = None
    
    try:
        # 1. Read HTML content
        html_content_bytes = await input_file.read()
        html_content = html_content_bytes.decode('utf-8', errors='ignore')

        # 2. Extract text using BeautifulSoup
        soup = BeautifulSoup(html_content, "html.parser")
        
        # Remove script and style elements
        for script_or_style in soup(["script", "style"]):
            script_or_style.decompose()
        
        text = soup.get_text(separator="\n", strip=True)

        # 3. Save to temp file
        fd_txt, temp_txt_path = tempfile.mkstemp(suffix=".txt")
        with os.fdopen(fd_txt, "w", encoding="utf-8") as f:
            f.write(text)

        # 4. Schedule cleanup
        background_tasks.add_task(cleanup_file, temp_txt_path)

        # 5. Return response
        return FileResponse(
            temp_txt_path,
            media_type="text/plain",
            filename=input_file.filename.rsplit('.', 1)[0] + ".txt"
        )
    except Exception as e:
        if temp_txt_path:
            cleanup_file(temp_txt_path)
        
        print("\n" + "!" * 60)
        print(f"HTML→TXT Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!" * 60 + "\n")
            
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )

# ============ ODT =============== #
@router.post("/odt-to-pdf") # pending
async def convert_odt_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an ODT file → PDF
    Uses unoconv (LibreOffice).
    """
    if not input_file.filename.lower().endswith(".odt"):
        raise HTTPException(status_code=400, detail="Input file must be a .odt file.")
    
    return await run_unoconv_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        output_format="pdf",
        output_suffix=".pdf",
        output_media_type="application/pdf"
    )

@router.post("/odt-to-docx") # pending
async def convert_odt_to_docx(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an ODT file → DOCX
    Uses unoconv (LibreOffice).
    """
    if not input_file.filename.lower().endswith(".odt"):
        raise HTTPException(status_code=400, detail="Input file must be a .odt file.")
    
    return await run_unoconv_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        output_format="docx",
        output_suffix=".docx",
        output_media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    )

# ============ RTF =============== #
@router.post("/rtf-to-markdown") # checked
async def convert_rtf_to_markdown(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an RTF file → Markdown
    Uses pypandoc.
    """
    if not input_file.filename.lower().endswith(".rtf"):
        raise HTTPException(status_code=400, detail="Input file must be a .rtf file.")

    return await run_pandoc_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        input_format="rtf",
        output_format="md",
        output_suffix=".md",
        output_media_type="text/markdown"
    )

@router.post("/rtf-to-txt") # checked
async def convert_rtf_to_txt(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an RTF file → TXT
    Uses pypandoc.
    """
    if not input_file.filename.lower().endswith(".rtf"):
        raise HTTPException(status_code=400, detail="Input file must be a .rtf file.")

    return await run_pandoc_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        input_format="rtf",
        output_format="plain",
        output_suffix=".txt",
        output_media_type="text/plain"
    )

# ============ EPUB =============== #
@router.post("/epub-to-pdf") # checked
async def convert_epub_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an EPUB file -> PDF using a 2-step process to avoid TeX Live.
    1. EPUB -> HTML (using Pandoc)
    2. HTML -> PDF (using Playwright)
    """
    if not input_file.filename.lower().endswith(".epub"):
        raise HTTPException(status_code=400, detail="Input file must be a .epub file.")

    temp_epub_path = None
    temp_html_path = None
    temp_pdf_path = None
    files_to_cleanup = []

    try:
        # === STEP 1: Save EPUB to disk ===
        epub_content = await input_file.read()
        fd_epub, temp_epub_path = tempfile.mkstemp(suffix=".epub")
        files_to_cleanup.append(temp_epub_path)
        with os.fdopen(fd_epub, "wb") as f:
            f.write(epub_content)
        print(f"EPUB->PDF (Step 1): Saved EPUB to {temp_epub_path}")

        # === STEP 2: Convert EPUB -> HTML (using Pandoc) ===
        fd_html, temp_html_path = tempfile.mkstemp(suffix=".html")
        files_to_cleanup.append(temp_html_path)
        os.close(fd_html) # Close handle, pandoc writes to path

        pypandoc.convert_file(
            temp_epub_path,
            "html",
            format="epub",
            outputfile=temp_html_path,
            extra_args=["--standalone", "--self-contained"] # Create a full HTML file
        )
        print(f"EPUB->PDF (Step 2): Converted EPUB to HTML at {temp_html_path}")

        # === STEP 3: Read HTML content ===
        if not os.path.exists(temp_html_path) or os.path.getsize(temp_html_path) == 0:
            raise RuntimeError("Pandoc (EPUB->HTML) created an empty file.")
        
        with open(temp_html_path, "r", encoding="utf-8", errors="ignore") as f:
            html_content = f.read()

        # === STEP 4: Convert HTML -> PDF (using Playwright) ===
        fd_pdf, temp_pdf_path = tempfile.mkstemp(suffix=".pdf")
        files_to_cleanup.append(temp_pdf_path)
        os.close(fd_pdf)
        
        # Call the same synchronous Playwright function
        await asyncio.to_thread(
            run_playwright_conversion, 
            html_content, 
            temp_pdf_path
        )
        print(f"EPUB->PDF (Step 3): Converted HTML to PDF at {temp_pdf_path}")
        
        if not os.path.exists(temp_pdf_path) or os.path.getsize(temp_pdf_path) == 0:
            raise RuntimeError("Playwright (HTML->PDF) created an empty file.")

        # === STEP 5: Schedule cleanup ===
        if background_tasks:
            for f_path in files_to_cleanup:
                background_tasks.add_task(cleanup_file, f_path)

        # === STEP 6: Return Response ===
        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.rsplit('.', 1)[0] + ".pdf"
        )

    except Exception as e:
        # Immediate cleanup on error
        for f_path in files_to_cleanup:
            if f_path:
                cleanup_file(f_path)
        
        print("\n" + "!" * 60)
        print(f"EPUB→PDF Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!" * 60 + "\n")
        
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )

@router.post("/epub-to-markdown") # checked
async def convert_epub_to_markdown(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an EPUB file → Markdown
    Uses pypandoc.
    """
    if not input_file.filename.lower().endswith(".epub"):
        raise HTTPException(status_code=400, detail="Input file must be a .epub file.")

    return await run_pandoc_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        input_format="epub",
        output_format="md",
        output_suffix=".md",
        output_media_type="text/markdown"
    )

# ============ MOBI =============== #
@router.post("/mobi-to-pdf") # pending
async def convert_mobi_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a MOBI file -> PDF
    Uses Calibre's ebook-convert.
    """
    if not input_file.filename.lower().endswith(".mobi"):
        raise HTTPException(status_code=400, detail="Input file must be a .mobi file.")

    # Use the new Calibre helper
    return await run_ebook_convert_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        output_suffix=".pdf",
        output_media_type="application/pdf"
    )

@router.post("/mobi-to-epub") # pending
async def convert_mobi_to_epub(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a MOBI file -> EPUB
    Uses Calibre's ebook-convert.
    """
    if not input_file.filename.lower().endswith(".mobi"):
        raise HTTPException(status_code=400, detail="Input file must be a .mobi file.")

    # Use the new Calibre helper
    return await run_ebook_convert_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        output_suffix=".epub",
        output_media_type="application/epub+zip"
    )

# ============ PPTX =============== #
@router.post("/pptx-to-pdf") # pending
async def convert_pptx_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts a PPTX file → PDF
    Uses unoconv (LibreOffice).
    """
    if not input_file.filename.lower().endswith(".pptx"):
        raise HTTPException(status_code=400, detail="Input file must be a .pptx file.")
    
    return await run_unoconv_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        output_format="pdf",
        output_suffix=".pdf",
        output_media_type="application/pdf"
    )

# ============ MDX =============== #
@router.post("/mdx-to-pdf") # checked
async def convert_mdx_to_pdf(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an MDX (.mdx) file → PDF
    Uses the same 2-step process as Markdown-to-PDF.
    WARNING: JSX components will NOT be rendered. They will be treated as text.
    """
    if not input_file.filename.lower().endswith(".mdx"):
        raise HTTPException(status_code=400, detail="Input file must be a .mdx file.")

    files_to_cleanup = []
    temp_pdf_path = None
    
    try:
        # 1. Read the file
        mdx_content_bytes = await input_file.read()
        mdx_content = mdx_content_bytes.decode('utf-8')

        # === STEP 1: MDX → HTML (Pure Python) ===
        # We treat MDX as "gfm-like" Markdown. JSX will be passed through as text.
        print(f"MDX→PDF Step 1 (MDX→HTML) for {input_file.filename}")
        md = MarkdownIt("gfm-like")
        html_content = md.render(mdx_content)
        
        # (Same styling as markdown-to-pdf)
        html_with_style = f"""
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"><style>
        body {{ font-family: sans-serif; line-height: 1.6; padding: 2em; max-width: 800px; margin: 0 auto; }}
        pre {{ background-color: #f4f4f4; padding: 1em; border-radius: 5px; overflow-x: auto; }}
        code {{ font-family: "Courier New", monospace; }}
        blockquote {{ border-left: 5px solid #ccc; padding-left: 1em; margin-left: 0; color: #555; }}
        table {{ border-collapse: collapse; width: 100%; margin-bottom: 1.5em; }}
        th, td {{ border: 1px solid #ddd; padding: 10px 12px; text-align: left; }}
        th {{ background-color: #f2f2f2; font-weight: 600; }}
        tr:nth-child(even) {{ background-color: #f9f9f9; }}
        </style></head>
        <body>{html_content}</body>
        </html>
        """

        # 2. Create path for final PDF output
        temp_pdf = tempfile.NamedTemporaryFile(suffix=".pdf", delete=False)
        temp_pdf_path = temp_pdf.name
        files_to_cleanup.append(temp_pdf_path)
        temp_pdf.close()

        # === STEP 2: HTML → PDF (with Playwright) ===
        await asyncio.to_thread(
            run_playwright_conversion, 
            html_with_style, 
            temp_pdf_path
        )
        
        # 4. Schedule cleanup
        background_tasks.add_task(cleanup_file, temp_pdf_path)

        # 5. Return File Response
        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.replace(".mdx", ".pdf")
        )

    except Exception as e:
        print("\n" + "!" * 60)
        print(f"MDX→PDF Conversion Error")
        print(f"File: {input_file.filename}")
        print(f"Error: {type(e).__name__}: {str(e)}")
        traceback.print_exc()
        print("!" * 60 + "\n")

        for f_path in files_to_cleanup:
            cleanup_file(f_path)
            
        raise HTTPException(
            status_code=500, 
            detail=f"Conversion failed: {type(e).__name__}: {str(e)}"
        )

@router.post("/mdx-to-html") # checked
async def convert_mdx_to_html(background_tasks: BackgroundTasks, input_file: UploadFile = File(...)):
    """
    Converts an MDX (.mdx) file → HTML (.html)
    WARNING: JSX components will NOT be rendered. They will be treated as text.
    """
    if not input_file.filename.lower().endswith(".mdx"):
        raise HTTPException(status_code=400, detail="Input file must be a .mdx file.")

    base_filename = input_file.filename.rsplit('.', 1)[0]
    
    return await run_pandoc_conversion(
        background_tasks=background_tasks,
        input_file=input_file,
        input_format="md", # Treat as Markdown
        output_format="html",
        output_suffix=".html",
        output_media_type="text/html",
        extra_args=[
            "--standalone",
            "--self-contained",
            f"--metadata=title:{base_filename}"
        ]
    )
