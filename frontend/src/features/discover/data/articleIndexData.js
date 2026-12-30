import { Database, FileText, Image, Film, Package } from "lucide-react";

export const articleIndexData = {
    title: "Supported File Formats",
    subtitle:
        "Reference guides for all 73 formats FlexiFile supports across documents, images, audio and video, archives, and data.",
};

export const featuredArticles = [
    {
        id: "documents",
        index: "01",
        title: "Document Formats",
        description:
            "How PDF, DOCX, Markdown, and eBook formats store text, layout, and typography, and when to use each one.",
        icon: FileText,
        formats: [
            "TXT", "MD", "HTML", "PDF", "DOCX", "ODT", "RTF", "EPUB", "MOBI", "PPTX", "MDX",
        ],
        link: "/discover/documents",
    },
    {
        id: "images",
        index: "02",
        title: "Image Formats",
        description:
            "Compare lossless PNG, compressed JPG and WebP, vector SVG, and camera RAW files to pick the right format.",
        icon: Image,
        formats: [
            "JPG", "JPEG", "PNG", "WEBP", "BMP", "GIF", "TIFF", "ICO", "SVG", "HEIC", "AVIF", "PSD",
            "RAW", "CR2", "NEF", "ARW", "RAF", "ORF", "RW2", "PEF", "DNG", "EXR", "TGA",
        ],
        link: "/discover/images",
    },
    {
        id: "media",
        index: "03",
        title: "Audio & Video Formats",
        description:
            "What separates MP3, WAV, and FLAC audio from MP4, MOV, and MKV video containers, plus common codec tradeoffs.",
        icon: Film,
        formats: [
            "MP3", "WAV", "OGG", "FLAC", "AAC", "M4A", "OPUS", "WMA", "AIFF", "WV",
            "MP4", "AVI", "MOV", "MKV", "WEBM", "FLV", "WMV", "M2TS", "TS",
        ],
        link: "/discover/media",
    },
    {
        id: "archives",
        index: "04",
        title: "Archive & Compression",
        description:
            "How ZIP, 7Z, RAR, and TAR archives package directories and trade compression ratio for speed.",
        icon: Package,
        formats: [
            "ZIP", "TAR", "TAR.GZ", "TAR.BZ2", "TAR.XZ", "GZ", "BZ2", "XZ", "7Z", "RAR",
        ],
        link: "/discover/archives",
    },
    {
        id: "data",
        index: "05",
        title: "Structured Data Formats",
        description:
            "Differences between CSV, JSON, YAML, Excel, and columnar Parquet files for spreadsheets, APIs, and pipelines.",
        icon: Database,
        formats: [
            "CSV", "JSON", "YAML", "YML", "XLSX", "PARQUET", "XML", "NDJSON", "TSV", "FEATHER",
        ],
        link: "/discover/data",
    },
];
