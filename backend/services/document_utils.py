import os
import tempfile
from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
import docx2pdf
from pdf2docx import Converter
from docx import Document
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
import fitz  # PyMuPDF

router = APIRouter()

def cleanup_file(path: str):
    """Delete temporary file safely"""
    try:
        if os.path.exists(path):
            os.remove(path)
    except Exception as e:
        print(f"Error cleaning up file {path}: {e}")

@router.post("/docx-to-pdf") # checked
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

@router.post("/pdf-to-docx") # checked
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

@router.post("/txt-to-markdown") # checked
async def convert_txt_to_markdown(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
    
@router.post("/markdown-to-txt") 
async def convert_markdown_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """
    Converts a Markdown (.md) file → plain text (.txt).
    Strips Markdown syntax while preserving readable text.
    """
    if not input_file.filename.lower().endswith(".md"):
        raise HTTPException(status_code=400, detail="Input file must be a .md file.")

    # Initialize for cleanup scope
    temp_txt_path = None 

    try:
        md_content = await input_file.read()
        text = md_content.decode("utf-8", errors="ignore")

        # --- Enhanced and Targeted Markdown Stripping ---
        
        # 1. Remove code blocks (and often lists/headings) by replacing the whole line
        plain_text = re.sub(r'(`{3}.*?`{3}|^- .*|^#+ .*|^\s*[-*+] .*|^> ?.*)', '', text, flags=re.MULTILINE | re.DOTALL)
        
        # 2. Remove inline code, links, and images (preserving the link text)
        plain_text = re.sub(r'\[(.*?)\]\(.*?\)', r'\1', plain_text) # [Link Text](URL) -> Link Text
        plain_text = re.sub(r'!\[(.*?)\]\(.*?\)', r'\1', plain_text) # ![Image Alt Text](URL) -> Image Alt Text
        plain_text = re.sub(r'`(.*?)`', r'\1', plain_text) # `inline code` -> inline code

        # 3. Remove bold/italic markers
        plain_text = re.sub(r'(\*\*|__|__|\*|_)', '', plain_text)
        
        # 4. Collapse multiple newlines and normalize whitespace
        plain_text = re.sub(r'\n{2,}', '\n\n', plain_text).strip()
        plain_text = re.sub(r'[ \t]+', ' ', plain_text) # Tabs/multiple spaces -> single space

        # Temporary file creation using mkstemp for robustness
        fd, temp_txt_path = tempfile.mkstemp(suffix=".txt")

        # Write to file descriptor
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            f.write(plain_text)

        # Schedule file cleanup
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_txt_path)

        # Return file response
        return FileResponse(
            temp_txt_path,
            media_type="text/plain",
            filename=input_file.filename.replace(".md", ".txt")
        )

    except Exception as e:
        # Robust cleanup on error
        if temp_txt_path:
            cleanup_file(temp_txt_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")
    
@router.post("/txt-to-docx") # checked
async def convert_txt_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
    
@router.post("/docx-to-txt") # checked
async def convert_docx_to_txt(input_file: UploadFile = File(...),background_tasks: BackgroundTasks = None):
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


    """
    Converts a TXT file to PDF by chaining:
    1️⃣ TXT → DOCX (via python-docx)
    2️⃣ DOCX → PDF (via pypandoc)
    """
    if not input_file.filename.lower().endswith(".txt"):
        raise HTTPException(status_code=400, detail="Input file must be a .txt file.")

    # Initialize paths for safe cleanup
    temp_txt_path = None
    temp_docx_path = None
    temp_pdf_path = None

    try:
        txt_content = await input_file.read()
        text = txt_content.decode("utf-8", errors="ignore")

        # Create temporary file paths
        fd_txt, temp_txt_path = tempfile.mkstemp(suffix=".txt")
        fd_docx, temp_docx_path = tempfile.mkstemp(suffix=".docx")
        fd_pdf, temp_pdf_path = tempfile.mkstemp(suffix=".pdf")
        
        # Close file descriptors for DOCX and PDF, as they will be written by libraries
        os.close(fd_docx)
        os.close(fd_pdf)

        # Write TXT content to temporary TXT file
        with os.fdopen(fd_txt, "w", encoding="utf-8") as f:
            f.write(text)

        # --- 1️⃣ TXT → DOCX (Requires 'python-docx') ---
        document = Document()
        document.add_paragraph(text) 
        document.save(temp_docx_path)

        # --- 2️⃣ DOCX → PDF (Requires Pandoc) ---
        pypandoc.convert_file(
            source_file=temp_docx_path,
            to="pdf",
            format="docx", # Specify input format
            outputfile=temp_pdf_path,
            extra_args=["--standalone"]
        )

        # Schedule cleanup (after response)
        if background_tasks:
            background_tasks.add_task(cleanup_file, temp_txt_path)
            background_tasks.add_task(cleanup_file, temp_docx_path)
            background_tasks.add_task(cleanup_file, temp_pdf_path)

        # Return file response
        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.replace(".txt", ".pdf")
        )

    except Exception as e:
        # 🚨 DEBUGGING: Print the full traceback to the server console 🚨
        print("-" * 50)
        print("!!! PYTHON EXCEPTION TRACEBACK FOR /txt-to-pdf 500 ERROR !!!")
        traceback.print_exc() 
        print("-" * 50)
        
        # Robust Cleanup on Error
        if temp_txt_path:
            cleanup_file(temp_txt_path)
        if temp_docx_path:
            cleanup_file(temp_docx_path)
        if temp_pdf_path:
            cleanup_file(temp_pdf_path)
            
        raise HTTPException(status_code=500, detail=f"Conversion failed: {type(e).__name__}: {str(e)}")

@router.post("/pdf-to-txt") # checked
async def convert_pdf_to_txt(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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

@router.post("/txt-to-pdf") # checked
async def convert_txt_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
       
@router.post("/docx-to-markdown") # checked
async def convert_docx_to_markdown(input_file: UploadFile = File(...),background_tasks: BackgroundTasks = None):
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

@router.post("/markdown-to-docx")
async def convert_markdown_to_docx(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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

@router.post("/pdf-to-markdown") # checked
async def convert_pdf_to_markdown(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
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
    
@router.post("/markdown-to-pdf")
async def convert_markdown_to_pdf(input_file: UploadFile = File(...), background_tasks: BackgroundTasks = None):
    """
    Converts a Markdown (.md) file → PDF
    Uses pypandoc for high-quality document rendering.
    """
    if not input_file.filename.lower().endswith(".md"):
        raise HTTPException(status_code=400, detail="Input file must be a .md file.")

    try:
        # Save uploaded Markdown
        temp_md_path = tempfile.NamedTemporaryFile(suffix=".md", delete=False).name
        with open(temp_md_path, "wb") as f:
            f.write(await input_file.read())

        temp_pdf_path = tempfile.NamedTemporaryFile(suffix=".pdf", delete=False).name

        # Markdown → PDF conversion
        pypandoc.convert_file(
            temp_md_path,
            "pdf",
            outputfile=temp_pdf_path,
            extra_args=["--standalone"]
        )

        # Cleanup after response
        background_tasks.add_task(cleanup_file, temp_md_path)
        background_tasks.add_task(cleanup_file, temp_pdf_path)

        return FileResponse(
            temp_pdf_path,
            media_type="application/pdf",
            filename=input_file.filename.replace(".md", ".pdf")
        )

    except Exception as e:
        cleanup_file(temp_md_path)
        cleanup_file(temp_pdf_path)
        raise HTTPException(status_code=500, detail=f"Conversion failed: {str(e)}")