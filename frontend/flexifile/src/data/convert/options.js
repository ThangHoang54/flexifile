import { FileText, Image, Music, Film, Archive } from "lucide-react";

export const conversionOptions = {
    // ===== DOCUMENTS =====
    pdf: [
        { value: "pdf-to-docx", label: "PDF → DOCX", icon: FileText },
        { value: "pdf-to-txt", label: "PDF → TXT", icon: FileText },
        { value: "pdf-to-markdown", label: "PDF → Markdown", icon: FileText }
    ],
    docx: [
        { value: "docx-to-pdf", label: "DOCX → PDF", icon: FileText },
        { value: "docx-to-txt", label: "DOCX → TXT", icon: FileText },
        { value: "docx-to-markdown", label: "DOCX → Markdown", icon: FileText }
    ],
    txt: [
        { value: "txt-to-pdf", label: "TXT → PDF", icon: FileText },
        { value: "txt-to-docx", label: "TXT → DOCX", icon: FileText },
        { value: "txt-to-markdown", label: "TXT → Markdown", icon: FileText }
    ],
    md: [
        { value: "markdown-to-pdf", label: "Markdown → PDF", icon: FileText },
        { value: "markdown-to-docx", label: "Markdown → DOCX", icon: FileText },
        { value: "markdown-to-txt", label: "Markdown → TXT", icon: FileText }
    ],

    // ===== IMAGES =====
    jpg: [
        { value: "jpg-to-png", label: "JPG → PNG", icon: Image },
        { value: "jpg-to-webp", label: "JPG → WebP", icon: Image },
        { value: "jpg-to-gif", label: "JPG → GIF", icon: Image }
    ],
    png: [
        { value: "png-to-jpg", label: "PNG → JPG", icon: Image },
        { value: "png-to-webp", label: "PNG → WebP", icon: Image },
        { value: "png-to-gif", label: "PNG → GIF", icon: Image },
    ],
    webp: [
        { value: "webp-to-png", label: "WebP → PNG", icon: Image },
        { value: "webp-to-jpg", label: "WebP → JPG", icon: Image },
        { value: "webp-to-gif", label: "WebP → GIF", icon: Image },
    ],
    gif: [
        { value: "gif-to-png", label: "GIF → PNG", icon: Image },
        { value: "gif-to-jpg", label: "GIF → JPG", icon: Image },
        { value: "gif-to-webp", label: "GIF → WebP", icon: Image }
    ],

    // ===== MEDIA =====
    mp4: [
        { value: "mp4-to-mp3", label: "MP4 → MP3", icon: Music },
        { value: "mp4-to-avi", label: "MP4 → AVI", icon: Film }
    ],
    avi: [
         { value: "avi-to-mp3", label: "AVI → MP3", icon: Music },
        { value: "avi-to-mp4", label: "AVI → MP4", icon: Film }
    ],
    mp3: [
        { value: "mp3-to-wav", label: "MP3 → WAV", icon: Music },
        { value: "mp3-to-ogg", label: "MP3 → OGG", icon: Music }
    ],

    // ===== ARCHIVES =====
    zip: [
        { value: "zip-to-tar", label: "ZIP → TAR", icon: Archive },
        { value: "zip-to-gz", label: "ZIP → GZ", icon: Archive },
    ],
    tar: [
        { value: "tar-to-zip", label: "TAR → ZIP", icon: Archive },
        { value: "tar-to-gz", label: "TAR → GZ", icon: Archive },
    ],
    gz: [
        { value: "gz-to-zip", label: "GZ → ZIP", icon: Archive },
        { value: "gz-to-tar", label: "GZ → TAR", icon: Archive }
    ]
};