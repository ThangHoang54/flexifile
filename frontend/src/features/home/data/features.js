import { FileText, Image as ImageIcon, Film, Archive, Database } from 'lucide-react';

export const featuresData = {
    title: "What FlexiFile converts",
    subtitle: "73 supported formats and 163 conversion paths across five file categories.",
    features: [
        {
            category: "Documents",
            icon: FileText,
            tagline: "Text, office files, and eBooks",
            formatCount: 11,
            pathCount: 28,
            discoverPath: "/discover/documents",
            description: "Convert between 11 document and eBook formats across 28 paths. Handles reports, resumes, academic papers, Markdown docs, and digital books.",
            formats: ["PDF", "DOCX", "PPTX", "EPUB", "MOBI", "MD", "MDX", "HTML", "ODT", "RTF", "TXT"],
            popularConversions: [
                { from: "PDF", to: "DOCX", label: "Editable Word document", tag: "Popular" },
                { from: "DOCX", to: "PDF", label: "Print-ready PDF", tag: "Common" },
                { from: "MD", to: "PDF", label: "Markdown to PDF", tag: "Docs" },
                { from: "EPUB", to: "PDF", label: "eBook to PDF", tag: "eBook" }
            ],
            highlight: [
                "Keeps layout, tables, and headings intact across conversions",
                "Supports Markdown (MD and MDX) and HTML for technical writing",
                "Converts eBooks between EPUB, MOBI, and PDF"
            ]
        },
        {
            category: "Images",
            icon: ImageIcon,
            tagline: "Raster, vector, and camera RAW",
            formatCount: 23,
            pathCount: 37,
            discoverPath: "/discover/images",
            description: "Convert between 23 raster, vector, and camera RAW formats across 37 paths. Works with web assets, Photoshop files, iPhone photos, and DSLR captures.",
            formats: [
                "PNG", "JPG", "WEBP", "SVG", "HEIC", "AVIF", "PSD", "GIF", "TIFF", "BMP", "ICO", "EXR", "TGA",
                "RAW", "CR2", "NEF", "ARW", "DNG", "RAF", "ORF", "RW2", "PEF"
            ],
            popularConversions: [
                { from: "HEIC", to: "JPG", label: "iPhone photos to JPG", tag: "Popular" },
                { from: "PNG", to: "WEBP", label: "Smaller web images", tag: "Web" },
                { from: "SVG", to: "PNG", label: "Vector to raster PNG", tag: "Design" },
                { from: "PSD", to: "PNG", label: "Export Photoshop files", tag: "Editing" }
            ],
            highlight: [
                "Converts iPhone HEIC and AVIF photos to JPG, PNG, or WebP",
                "Reads Adobe PSD and 10+ camera RAW formats (CR2, NEF, ARW, DNG)",
                "Renders SVG vectors to PNG, JPG, and print-ready PDF"
            ]
        },
        {
            category: "Audio & Video",
            icon: Film,
            tagline: "Audio tracks and video containers",
            formatCount: 19,
            pathCount: 51,
            discoverPath: "/discover/media",
            description: "Convert across 10 audio and 9 video formats with 51 conversion paths. Extract audio from video, transcode clips, or switch between lossless audio formats.",
            formats: [
                "MP4", "MP3", "WAV", "FLAC", "MKV", "MOV", "WEBM", "AVI", "AAC", "M4A", "OGG", "OPUS",
                "AIFF", "WMA", "WMV", "FLV", "M2TS", "TS", "WV"
            ],
            popularConversions: [
                { from: "MP4", to: "MP3", label: "Extract audio from video", tag: "Popular" },
                { from: "MOV", to: "MP4", label: "Standard video playback", tag: "Video" },
                { from: "FLAC", to: "MP3", label: "Smaller audio for mobile", tag: "Audio" },
                { from: "MP4", to: "GIF", label: "Short animated clips", tag: "Clips" }
            ],
            highlight: [
                "Extracts MP3 or WAV audio tracks from video files in one step",
                "Converts lossless audio between FLAC, WAV, AIFF, and WavPack",
                "Transcodes video containers across MP4, MKV, MOV, and WebM"
            ]
        },
        {
            category: "Archives",
            icon: Archive,
            tagline: "Compressed bundles and tarballs",
            formatCount: 10,
            pathCount: 23,
            discoverPath: "/discover/archives",
            description: "Repackage 10 archive and compression formats across 23 paths. Open legacy RAR or 7Z files as standard ZIP, or convert Linux tarballs for Windows and macOS.",
            formats: ["ZIP", "RAR", "7Z", "TAR", "TAR.GZ", "TAR.BZ2", "TAR.XZ", "GZ", "BZ2", "XZ"],
            popularConversions: [
                { from: "RAR", to: "ZIP", label: "Open RAR without WinRAR", tag: "Popular" },
                { from: "7Z", to: "ZIP", label: "Standard ZIP archive", tag: "Common" },
                { from: "TAR.GZ", to: "ZIP", label: "Linux tarball to ZIP", tag: "Linux" },
                { from: "ZIP", to: "7Z", label: "Tighter LZMA compression", tag: "Compact" }
            ],
            highlight: [
                "Repackages RAR and 7Z archives into standard ZIP",
                "Converts Unix tarballs (TAR.GZ, TAR.XZ) to ZIP and back",
                "Preserves folder structure and file permissions"
            ]
        },
        {
            category: "Data",
            icon: Database,
            tagline: "Spreadsheets, configs, and columnar files",
            formatCount: 10,
            pathCount: 24,
            discoverPath: "/discover/data",
            description: "Convert structured data across 10 formats and 24 paths. Switch between Excel workbooks, CSV tables, JSON payloads, config files, and Parquet datasets.",
            formats: ["CSV", "JSON", "XLSX", "PARQUET", "YAML", "YML", "XML", "NDJSON", "TSV", "FEATHER"],
            popularConversions: [
                { from: "XLSX", to: "CSV", label: "Export Excel to CSV", tag: "Popular" },
                { from: "CSV", to: "JSON", label: "Table to JSON array", tag: "API" },
                { from: "CSV", to: "PARQUET", label: "Columnar storage format", tag: "Data" },
                { from: "JSON", to: "YAML", label: "Readable config format", tag: "Config" }
            ],
            highlight: [
                "Exports Excel (XLSX) sheets to CSV, JSON, or Apache Parquet",
                "Supports columnar analytics formats including Parquet and Feather",
                "Converts config and log formats across JSON, YAML, XML, and NDJSON"
            ]
        }
    ]
};
