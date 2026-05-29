import asyncio
import os
import subprocess
import tempfile
import re
from pathlib import Path

import pdf2docx 
import pypandoc
from pypdf import PdfReader 
from fpdf import FPDF
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.enums import TA_LEFT
import fitz 
from markdown_it import MarkdownIt
from bs4 import BeautifulSoup
from docx import Document
from docx.shared import Pt

# === CORE HELPERS === #
async def _run_libreoffice(input_path: Path, output_path: Path, output_format: str) -> None:
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            cmd = ["soffice", "--headless", "--nologo", "--nolockcheck", "--nodefault", "--norestore", 
                   "--convert-to", output_format, "--outdir", temp_dir, str(input_path)]
            try:
                subprocess.run(cmd, capture_output=True, timeout=60, check=True)
            except FileNotFoundError:
                cmd[0] = "libreoffice"
                subprocess.run(cmd, capture_output=True, timeout=60, check=True)
            
            # Find the output and move it to the requested path
            for f in os.listdir(temp_dir):
                if f.endswith(output_format):
                    os.rename(os.path.join(temp_dir, f), output_path)
                    break
        finally:
            import shutil
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def _run_pandoc(input_path: Path, output_path: Path, input_format: str, output_format: str, extra_args=None) -> None:
    def _process():
        pypandoc.convert_file(
            str(input_path), output_format, format=input_format, 
            outputfile=str(output_path), extra_args=extra_args or ["--standalone"]
        )
    await asyncio.to_thread(_process)

async def _run_playwright(html_content: str, output_path: Path) -> None:
    def _process():
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page()
            page.set_content(html_content)
            page.pdf(path=str(output_path), format="A4", print_background=True, 
                     margin={'top':'1in','right':'1in','bottom':'1in','left':'1in'})
            browser.close()
    await asyncio.to_thread(_process)

async def _run_ebook_convert(input_path: Path, output_path: Path) -> None:
    def _process():
        subprocess.run(["ebook-convert", str(input_path), str(output_path)], 
                       capture_output=True, timeout=120, check=True)
    await asyncio.to_thread(_process)

# ============ DOCX =============== #
async def convert_docx_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    await _run_libreoffice(input_path, output_path, "pdf")

async def convert_docx_to_txt(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "docx", "plain")

async def convert_docx_to_markdown(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "docx", "md")

# ============ PDF =============== #
async def convert_pdf_to_docx(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        cv = pdf2docx.Converter(str(input_path))
        try: cv.convert(str(output_path), start=0, end=None)
        finally: cv.close()
    await asyncio.to_thread(_process)

async def convert_pdf_to_txt(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        reader = PdfReader(str(input_path))
        extracted_text = "".join(page.extract_text() + "\n\n" for page in reader.pages)
        output_path.write_text(extracted_text, encoding="utf-8")
    await asyncio.to_thread(_process)

async def convert_pdf_to_markdown(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        doc = fitz.open(str(input_path))
        markdown_parts = [f"# Converted PDF\n\n*Converted from PDF - {doc.page_count} pages*\n\n---\n\n"]
        for page_num in range(doc.page_count):
            text = doc[page_num].get_text("text")
            if text.strip():
                markdown_parts.extend([f"## Page {page_num + 1}\n\n", text, "\n\n---\n\n"])
        doc.close()
        md_content = "".join(markdown_parts)
        md_content = re.sub(r'\n{4,}', '\n\n\n', md_content).replace("\r\n", "\n")
        output_path.write_text(md_content, encoding="utf-8")
    await asyncio.to_thread(_process)

async def convert_pdf_to_epub(input_path: Path, output_path: Path) -> None: # checked
    import tempfile
    fd, temp_md = tempfile.mkstemp(suffix=".md")
    os.close(fd)
    try:
        await convert_pdf_to_markdown(input_path, Path(temp_md))
        await _run_pandoc(Path(temp_md), output_path, "md", "epub", extra_args=["--standalone", "--toc"])
    finally:
        os.remove(temp_md)

# ============ TXT =============== #
async def convert_txt_to_docx(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        text = input_path.read_text(encoding="utf-8", errors="ignore")
        doc = Document()
        for para_text in text.split('\n'):
            if para_text.strip():
                p = doc.add_paragraph(para_text)
                for run in p.runs:
                    run.font.name = 'Calibri'
                    run.font.size = Pt(11)
            else:
                doc.add_paragraph()
        doc.save(str(output_path))
    await asyncio.to_thread(_process)

async def convert_txt_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        text = input_path.read_text(encoding="utf-8", errors="ignore")
        doc = SimpleDocTemplate(str(output_path), pagesize=letter, rightMargin=72, leftMargin=72, topMargin=72, bottomMargin=72)
        styles = getSampleStyleSheet()
        text_style = ParagraphStyle('CustomText', parent=styles['Normal'], fontSize=11, leading=14, alignment=TA_LEFT, spaceAfter=6)
        
        story = []
        for line in text.splitlines():
            if line.strip():
                escaped = line.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
                story.append(Paragraph(escaped, text_style))
            else:
                story.append(Spacer(1, 0.2*inch))
        doc.build(story)
    await asyncio.to_thread(_process)

async def convert_txt_to_markdown(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        text = input_path.read_text(encoding="utf-8", errors="ignore")
        md = "\n".join(f"> {line.strip()}" if line.strip() else "" for line in text.splitlines())
        output_path.write_text(md, encoding="utf-8")
    await asyncio.to_thread(_process)

# ============ MD =============== #
async def convert_md_to_docx(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "md", "docx")

async def convert_md_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    md_content = input_path.read_text(encoding='utf-8')
    md = MarkdownIt("gfm-like")
    html_content = f"<html><body style='font-family: sans-serif; padding: 2em;'>{md.render(md_content)}</body></html>"
    await _run_playwright(html_content, output_path)

async def convert_md_to_html(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "md", "html", extra_args=["--standalone", "--self-contained"])

# ============ HTML =============== #
async def convert_html_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    html_content = input_path.read_text(encoding='utf-8', errors='ignore')
    await _run_playwright(html_content, output_path)

async def convert_html_to_markdown(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "html", "md")

async def convert_html_to_txt(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        soup = BeautifulSoup(input_path.read_text(encoding='utf-8', errors='ignore'), "html.parser")
        for script in soup(["script", "style"]): script.decompose()
        output_path.write_text(soup.get_text(separator="\n", strip=True), encoding="utf-8")
    await asyncio.to_thread(_process)

# ============ ODT =============== #
async def convert_odt_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    await _run_libreoffice(input_path, output_path, "pdf")

async def convert_odt_to_docx(input_path: Path, output_path: Path) -> None: # checked
    await _run_libreoffice(input_path, output_path, "docx")

# ============ RTF =============== #
async def convert_rtf_to_markdown(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "rtf", "md")

async def convert_rtf_to_txt(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "rtf", "plain")

# ============ EPUB =============== #
async def convert_epub_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    import tempfile
    fd, temp_html = tempfile.mkstemp(suffix=".html")
    os.close(fd)
    def _read_and_clean():
        content = Path(temp_html).read_text(encoding='utf-8', errors='ignore')
        os.remove(temp_html)
        return content

    await _run_pandoc(input_path, Path(temp_html), "epub", "html", extra_args=["--standalone"])
    html_content = await asyncio.to_thread(_read_and_clean)
    await _run_playwright(html_content, output_path)

async def convert_epub_to_markdown(input_path: Path, output_path: Path) -> None: # checked
    await _run_pandoc(input_path, output_path, "epub", "md")

# ============ MOBI =============== #
async def convert_mobi_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    await _run_ebook_convert(input_path, output_path)

async def convert_mobi_to_epub(input_path: Path, output_path: Path) -> None: # checked
    await _run_ebook_convert(input_path, output_path)

# ============ PPTX =============== #
async def convert_pptx_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    await _run_libreoffice(input_path, output_path, "pdf")

# ============ MDX =============== #
async def convert_mdx_to_pdf(input_path: Path, output_path: Path) -> None: # checked
    await convert_md_to_pdf(input_path, output_path) # Uses the same rendering process

async def convert_mdx_to_html(input_path: Path, output_path: Path) -> None: # checked
    await convert_md_to_html(input_path, output_path)