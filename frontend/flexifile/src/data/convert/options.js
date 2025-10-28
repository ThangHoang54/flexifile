import { FileText, Image, Film, Archive, FileAudioIcon, PlaySquare, Braces } from "lucide-react";

export const conversionOptions = {
    // ===== DOCUMENTS =====
    docx: [
        { value: "docx-to-pdf", label: "DOCX → PDF", icon: FileText },
        { value: "docx-to-txt", label: "DOCX → TXT", icon: FileText },
        { value: "docx-to-markdown", label: "DOCX → Markdown", icon: FileText }
    ],
    pdf: [
        { value: "pdf-to-docx", label: "PDF → DOCX", icon: FileText },
        { value: "pdf-to-txt", label: "PDF → TXT", icon: FileText },
        { value: "pdf-to-markdown", label: "PDF → Markdown", icon: FileText },
        { value: "pdf-to-epub", label: "PDF → EPUB", icon: FileText }
    ],
    txt: [
        { value: "txt-to-pdf", label: "TXT → PDF", icon: FileText },
        { value: "txt-to-docx", label: "TXT → DOCX", icon: FileText },
        { value: "txt-to-markdown", label: "TXT → Markdown", icon: FileText }
    ],
    md: [
        { value: "markdown-to-pdf", label: "Markdown → PDF", icon: FileText },
        { value: "markdown-to-docx", label: "Markdown → DOCX", icon: FileText },
        { value: "markdown-to-html", label: "Markdown → HTML", icon: FileText }
    ],
    html: [
        { value: "html-to-markdown", label: "HTML → Markdown", icon: FileText },
        { value: "html-to-pdf", label: "HTML → PDF", icon: FileText },
        { value: "html-to-txt", label: "HTML → TXT", icon: FileText }
    ],
    odt: [
        { value: "odt-to-pdf", label: "ODT → PDF", icon: FileText },
        { value: "odt-to-docx", label: "ODT → DOCX", icon: FileText },
    ],
    rtf: [
        { value: "rtf-to-pdf", label: "RTF → PDF", icon: FileText },
        { value: "rtf-to-txt", label: "RTF → DOCX", icon: FileText },
        { value: "rtf-to-markdown", label: "RTF → Markdown", icon: FileText }
    ],
    epub: [
        { value: "epub-to-pdf", label: "EPUB → PDF", icon: FileText },
        { value: "epub-to-markdown", label: "EPUB → Markdown", icon: FileText },
    ],
    mobi: [
        { value: "mobi-to-pdf", label: "MOBI → PDF", icon: FileText },
        { value: "mobi-to-epub", label: "MOBI → EPUB", icon: FileText }
    ],
    tex: [
        { value: "tex-to-pdf", label: "TEX → PDF", icon: FileText }
    ],
    pptx: [
        { value: "pptx-to-PDF", label: "PPTX → PDF", icon: FileText }
    ],
    mdx: [
        { value: "mdx-to-pdf", label: "MDX → PDF", icon: FileText },
        { value: "mdx-to-html", label: "MDX → HTML", icon: FileText },
    ],

    // ===== IMAGES =====
    jpg: [
        { value: "jpg-to-png", label: "JPG → PNG", icon: Image },
        { value: "jpg-to-webp", label: "JPG → WebP", icon: Image },
        { value: "jpg-to-bmp", label: "JPG → BMP", icon: Image },
        { value: "jpg-to-tiff", label: "JPG → TIFF", icon: Image },
        { value: "jpg-to-gif", label: "JPG → GIF", icon: Image }
    ],
    png: [
        { value: "png-to-jpg", label: "PNG → JPG", icon: Image },
        { value: "png-to-webp", label: "PNG → WebP", icon: Image },
        { value: "png-to-bmp", label: "PNG → BMP", icon: Image },
        { value: "png-to-tiff", label: "PNG → TIFF", icon: Image }
    ],
    webp: [
        { value: "webp-to-png", label: "WEBP → PNG", icon: Image },
        { value: "webp-to-jpg", label: "WEDP → JPG", icon: Image },
        { value: "webp-to-tiff", label: "WEDP → TIFF", icon: Image },
    ],
    gif: [
        { value: "gif-to-png", label: "GIF → PNG", icon: Image },
        { value: "gif-to-jpg", label: "GIF → JPG", icon: Image },
        { value: "gif-to-mp4", label: "GIF → MP4", icon: Film }
    ],
    bmp: [
        { value: "bmp-to-png", label: "BMP → PNG", icon: Image },
        { value: "bmp-to-jpg", label: "BMP → JPG", icon: Image }
    ],
    tiff: [
        { value: "tiff-to-jpg", label: "TIFF → JPG", icon: Image },
        { value: "tiff-to-webp", label: "TIFF → WEDP", icon: Image },
        { value: "tiff-to-png", label: "TIFF → PNG", icon: Image }
    ],
    ico: [
        { value: "ico-to-png", label: "ICO → PNG", icon: Image },
        { value: "ico-to-jpg", label: "ICO → JPG", icon: Image }
    ],
    svg: [
        { value: "svg-to-png", label: "SVG → PNG", icon: Image },
        { value: "svg-to-jpg", label: "SVG → JPG", icon: Image },
        { value: "svg-to-pdf", label: "SVG → PDF", icon: FileText },
    ],
    heic: [
        { value: "heic-to-png", label: "HEIC → PNG", icon: Image },
        { value: "heic-to-jpg", label: "HEIC → JPG", icon: Image },
        { value: "heic-to-webp", label: "HEIC → WEBP", icon: Image }
    ],
    avif: [
        { value: "avif-to-png", label: "AVIF → PNG", icon: Image },
        { value: "avif-to-jpg", label: "AVIF → JPG", icon: Image },
        { value: "avif-to-webp", label: "AVIF → WEBP", icon: Image }
    ],
    psd: [
        { value: "psd-to-png", label: "PSD → PNG", icon: Image },
        { value: "psd-to-jpg", label: "PSD → JPG", icon: Image }
    ],
    raw: [
        { value: "raw-to-tiff", label: "RAW → TIFF", icon: Image },
        { value: "raw-to-jpg", label: "RAW → JPG", icon: Image }
    ],
    exr: [
        { value: "exr-to-png", label: "EXR → PNG", icon: Image },
        { value: "exr-to-jpg", label: "EXR → JPG", icon: Image },
        { value: "exr-to-tiff", label: "EXR → TIFF", icon: Image },
    ],
    tga: [
        { value: "tga-to-png", label: "TGA → PNG", icon: Image },
        { value: "tga-to-jpg", label: "TGA → JPG", icon: Image }
    ],

    // ===== MEDIA =====
    mp3: [
        { value: "mp3-to-wav", label: "MP3 → WAV", icon: FileAudioIcon },
        { value: "mp3-to-ogg", label: "MP3 → OGG", icon: FileAudioIcon },
        { value: "mp3-to-flac", label: "MP3 → FLAC", icon: FileAudioIcon },
        { value: "mp3-to-aac", label: "MP3 → AAC", icon: FileAudioIcon },
        { value: "mp3-to-m4c", label: "MP3 → M4C", icon: FileAudioIcon }
    ],
    wav: [
        { value: "wav-to-mp3", label: "WAV → MP3", icon: FileAudioIcon },
        { value: "wav-to-ogg", label: "WAV → OGG", icon: FileAudioIcon },
        { value: "wav-to-flac", label: "WAV → FLAC", icon: FileAudioIcon },
        { value: "wav-to-aac", label: "WAV → AAC", icon: FileAudioIcon }
    ],
    flac: [
        { value: "flac-to-mp3", label: "FLAC → MP3", icon: FileAudioIcon },
        { value: "flac-to-wav", label: "FLAC → WAV", icon: FileAudioIcon },
        { value: "flac-to-ogg", label: "FLAC → OGG", icon: FileAudioIcon }
    ],
    ogg: [
        { value: "ogg-to-mp3", label: "OGG → MP3", icon: FileAudioIcon },
        { value: "ogg-to-wav", label: "OGG → WAV", icon: FileAudioIcon },
    ],
    aac: [
        { value: "aac-to-mp3", label: "AAC → MP3", icon: FileAudioIcon },
        { value: "aac-to-wav", label: "AAC → WAV", icon: FileAudioIcon },
    ],
    m4c: [
        { value: "m4c-to-mp3", label: "M4C → MP3", icon: FileAudioIcon },
        { value: "m4c-to-wav", label: "M4C → WAV", icon: FileAudioIcon },
    ],
    opus: [
        { value: "opus-to-mp3", label: "OPUS → MP3", icon: FileAudioIcon },
        { value: "opus-to-wav", label: "OPUS → WAV", icon: FileAudioIcon },
        { value: "opus-to-ogg", label: "OPUS → OGG", icon: FileAudioIcon }
    ],
    wma: [
        { value: "wma-to-mp3", label: "WMA → MP3", icon: FileAudioIcon },
        { value: "wma-to-wav", label: "WMA → WAV", icon: FileAudioIcon }
    ],
    aiff: [
        { value: "aiff-to-wav", label: "AIFF → WAV", icon: FileAudioIcon },
        { value: "aiff-to-mp3", label: "AIFF → MP3", icon: FileAudioIcon }
    ],
    wv: [
        { value: "wv-to-wav", label: "WV → WAV", icon: FileAudioIcon },
        { value: "wv-to-flac", label: "WV → FLAC", icon: FileAudioIcon }
    ],

    mp4: [
        { value: "mp4-to-mp3", label: "MP4 → MP3", icon: FileAudioIcon },
        { value: "mp4-to-wav", label: "MP4 → WAV", icon: FileAudioIcon },
        { value: "mp4-to-avi", label: "MP4 → AVI", icon: Film },
        { value: "mp4-to-mov", label: "MP4 → MOV", icon: Film },
        { value: "mp4-to-mkv", label: "MP4 → MKV", icon: Film },
        { value: "mp4-to-webm", label: "MP4 → WEBM", icon: Film },
        { value: "mp4-to-gif", label: "MP4 → GIF", icon: PlaySquare }
    ],
    webm: [
        { value: "webm-to-mp4", label: "WEBM → MP4", icon: Film },
        { value: "webm-to-mov", label: "WEBM → MOV", icon: Film },
        { value: "webm-to-avi", label: "WEBM → AVI", icon: Film },
    ],
    mov: [
        { value: "mov-to-mp4", label: "MOV → MP4", icon: Film },
        { value: "mov-to-webm", label: "MOV → WEBM", icon: Film }
    ],
    mkv: [
        { value: "mkv-to-mp4", label: "MKV → MP4", icon: Film },
        { value: "mkv-to-webm", label: "MKV → WEBM", icon: Film }
    ],
    avi: [
        { value: "avi-to-mp4", label: "AVI → MP4", icon: Film },
        { value: "avi-to-mp3", label: "AVI → MP3", icon: FileAudioIcon },
        { value: "avi-to-webm", label: "AVI → WEBM", icon: Film }
    ],
    flv: [
        { value: "flv-to-mp4", label: "FLV → MP4", icon: Film },
        { value: "flv-to-webm", label: "FLV → WEBM", icon: Film }
    ],
    wmv: [
        { value: "wmv-to-mp4", label: "WMV → MP4", icon: Film },
        { value: "wmv-to-webm", label: "WMV → WEBM", icon: Film }
    ],
    m2ts: [
        { value: "m2ts-to-mp4", label: "AVI → MP4", icon: Film },
        { value: "m2ts-to-mkv", label: "AVI → MKV", icon: Film }
    ],
    ts: [
        { value: "ts-to-mp4", label: "AVI → MP4", icon: Film },
        { value: "ts-to-mkv", label: "AVI → MKV", icon: Film }
    ],

    // ===== ARCHIVES =====
    zip: [
        { value: "zip-to-tar", label: "ZIP → TAR", icon: Archive },
        { value: "zip-to-gz", label: "ZIP → GZ", icon: Archive },
        { value: "zip-to-tar.gz", label: "ZIP → TAR.GZ", icon: Archive },
        { value: "zip-to-7z", label: "ZIP → 7Z", icon: Archive }
    ],
    tar: [
        { value: "tar-to-zip", label: "TAR → ZIP", icon: Archive },
        { value: "tar-to-gz", label: "TAR → GZ", icon: Archive },
        { value: "tar-to-7z", label: "TAR → 7Z", icon: Archive }
    ],
    "tar.gz": [
        { value: "tar.gz-to-zip", label: "TAR.GZ → ZIP", icon: Archive },
        { value: "tar.gz-to-7z", label: "TAR.GZ → 7Z", icon: Archive }
    ],
    "tar.bz2": [
        { value: "tar.bz2-to-zip", label: "TAR.BZ2 → ZIP", icon: Archive },
        { value: "tar.bz2-to-tar.gz", label: "TAR.BZ2 → TAR.GZ", icon: Archive }
    ],
    "tar.xz": [
        { value: "tar.xz-to-zip", label: "TAR.XZ → ZIP", icon: Archive },
        { value: "tar.xz-to-tar.gz", label: "TAR.XZ → TAR.GZ", icon: Archive }
    ],
    "tgz": [
        { value: "tar.gz-to-zip", label: "TGZ → ZIP", icon: Archive },
        { value: "tar.gz-to-7z", label: "TGZ → 7Z", icon: Archive }
    ],
    "tbz": [
        { value: "tar.bz2-to-zip", label: "TBZ → ZIP", icon: Archive },
        { value: "tar.bz2-to-tar.gz", label: "TBZ → TAR.GZ", icon: Archive }
    ],
    "txz": [
        { value: "tar.xz-to-zip", label: "TXZ → ZIP", icon: Archive },
        { value: "tar.xz-to-tar.gz", label: "TXZ → TAR.GZ", icon: Archive }
    ],
    gz: [
        { value: "gz-to-zip", label: "GZ → ZIP", icon: Archive },
        { value: "gz-to-tar", label: "GZ → TAR", icon: Archive },
    ],
    bz2: [
        { value: "bz2-to-zip", label: "BZ2 → ZIP", icon: Archive },
        { value: "bz2-to-tar", label: "BZ2 → TAR", icon: Archive },
    ],
    xz: [
        { value: "xz-to-zip", label: "XZ → ZIP", icon: Archive },
        { value: "xz-to-tar", label: "XZ → TAR", icon: Archive },
    ],
    "7z": [
        { value: "7z-to-zip", label: "7Z → ZIP", icon: Archive },
        { value: "7z-to-tar", label: "7Z → TAR", icon: Archive },
    ],
    rar: [
        { value: "rar-to-zip", label: "RAR → ZIP", icon: Archive },
        { value: "rar-to-tar", label: "RAR → TAR", icon: Archive },
    ],

    // ===== DATA =====
    csv: [
        { value: "csv-to-json", label: "CSV → JSON", icon: Braces },
        { value: "csv-to-xlsx", label: "CSV → XLSX", icon: Braces },
        { value: "csv-to-yaml", label: "CSV → YAML", icon: Braces },
        { value: "csv-to-parquet", label: "CSV → PARQUET", icon: Braces },
        { value: "csv-to-tsv", label: "CSV → TSV", icon: Braces }
    ],
    json: [
        { value: "json-to-csv", label: "JSON → CSV", icon: Braces },
        { value: "json-to-yaml", label: "JSON → YAML", icon: Braces },
        { value: "json-to-ndjson", label: "JSON → NDJSON", icon: Braces }
    ],
    yaml: [
        { value: "yaml-to-json", label: "YAML → JSON", icon: Braces }
    ],
    yml: [
        { value: "yml-to-json", label: "YML → JSON", icon: Braces }
    ],
    xlsx: [
        { value: "xlsx-to-csv", label: "XLSX → CSV", icon: Braces },
        { value: "xlsx-to-json", label: "XLSX → JSON", icon: Braces },
        { value: "xlsx-to-parquet", label: "XLSX → PARQUET", icon: Braces }
    ],
    parquet: [
        { value: "parquet-to-csv", label: "PARQUET → JSON", icon: Braces },
        { value: "parquet-to-feather", label: "PARQUET → FEATHER", icon: Braces },
        { value: "parquet-to-json", label: "PARQUET → JSON", icon: Braces }
    ],
    xml: [
        { value: "xml-to-json", label: "XML → JSON", icon: Braces },
        { value: "xml-to-csv", label: "XML → CSV", icon: Braces }
    ],
    ndjson: [
        { value: "ndjson-to-json", label: "NDJSON → JSON", icon: Braces },
        { value: "ndjson-to-csv", label: "NDJSON → CSV", icon: Braces }
    ],
    tsv: [
        { value: "tsv-to-json", label: "TSV → JSON", icon: Braces },
        { value: "tsv-to-csv", label: "TSV → CSV", icon: Braces }
    ],
    feather: [
        { value: "feather-to-parquet", label: "FEATHER → PARQUET", icon: Braces },
        { value: "feather-to-csv", label: "FEATHER → CSV", icon: Braces }
    ],
};