import { FileText, Image as ImageIcon, Film, Archive, Database } from 'lucide-react';

export const featuresData = {
    title: "What can FlexiFile Do?",
    subtitle: "Powerful, privacy first conversions across 73 formats and 163 conversion paths, built for study, work, or play.",
    features: [
        {
            category: "Documents",
            icon: FileText,
            tagline: "From classroom to boardroom",
            formatCount: 11,
            pathCount: 28,
            discoverPath: "/discover/documents",
            description: "Seamlessly convert between 11 document and digital book formats across 28 conversion paths. Perfect for reports, resumes, academic papers, digital books, and technical publishing.",
            formats: ["PDF", "DOCX", "PPTX", "EPUB", "MOBI", "MD", "MDX", "HTML", "ODT", "RTF", "TXT"],
            popularConversions: [
                { from: "PDF", to: "DOCX", label: "Editable Word document", tag: "Popular" },
                { from: "DOCX", to: "PDF", label: "Print ready document", tag: "Essential" },
                { from: "MD", to: "PDF", label: "Developer docs to PDF", tag: "Dev" },
                { from: "EPUB", to: "PDF", label: "Universal eBook reader", tag: "eBook" }
            ],
            highlight: [
                "Preserves layout, tables, and typography across conversions",
                "First class Markdown (MD and MDX) & HTML support for developers",
                "Instant eBook transformations between EPUB, MOBI, and PDF"
            ]
        },
        {
            category: "Images",
            icon: ImageIcon,
            tagline: "Pictures that fit anywhere",
            formatCount: 23,
            pathCount: 37,
            discoverPath: "/discover/images",
            description: "Transform between 23 raster, vector, and camera RAW formats across 37 conversion paths. Built for photographers, UI designers, content creators, and web performance.",
            formats: [
                "PNG", "JPG", "WEBP", "SVG", "HEIC", "AVIF", "PSD", "GIF", "TIFF", "BMP", "ICO", "EXR", "TGA",
                "RAW", "CR2", "NEF", "ARW", "DNG", "RAF", "ORF", "RW2", "PEF"
            ],
            popularConversions: [
                { from: "HEIC", to: "JPG", label: "Apple photos to universal", tag: "Popular" },
                { from: "PNG", to: "WEBP", label: "Next gen web optimization", tag: "Web" },
                { from: "SVG", to: "PNG", label: "Crisp vector rasterization", tag: "Design" },
                { from: "PSD", to: "PNG", label: "Photoshop without Adobe", tag: "Pro" }
            ],
            highlight: [
                "Convert iPhone HEIC & modern AVIF to universal JPG, PNG, and WebP",
                "Native Adobe PSD & 10+ DSLR Camera RAW formats (CR2, NEF, ARW, DNG)",
                "Lossless vector SVG to PNG, JPG, and print ready PDF rendering"
            ]
        },
        {
            category: "Audio & Video",
            icon: Film,
            tagline: "Sound & motion, simplified",
            formatCount: 19,
            pathCount: 51,
            discoverPath: "/discover/media",
            description: "Convert across 10 audio and 9 video formats with 51 versatile conversion paths. Ideal for podcasters, video editors, audiophiles, and social media creators.",
            formats: [
                "MP4", "MP3", "WAV", "FLAC", "MKV", "MOV", "WEBM", "AVI", "AAC", "M4A", "OGG", "OPUS",
                "AIFF", "WMA", "WMV", "FLV", "M2TS", "TS", "WV"
            ],
            popularConversions: [
                { from: "MP4", to: "MP3", label: "Extract audio from video", tag: "Popular" },
                { from: "MOV", to: "MP4", label: "Universal video playback", tag: "Video" },
                { from: "FLAC", to: "MP3", label: "Studio audio for mobile", tag: "Audio" },
                { from: "MP4", to: "GIF", label: "Quick animated clips", tag: "Social" }
            ],
            highlight: [
                "Single click audio track extraction (MP3 and WAV) from any video file",
                "Lossless audiophile conversions between FLAC, WAV, AIFF, and WavPack",
                "Fast container remuxing & transcoding for MP4, MKV, MOV, and WebM"
            ]
        },
        {
            category: "Archives",
            icon: Archive,
            tagline: "Pack it up, unzip it fast",
            formatCount: 10,
            pathCount: 23,
            discoverPath: "/discover/archives",
            description: "Repackage between 10 compression and archive formats across 23 conversion paths. Move repositories, unpack legacy backups, or share bundles across systems effortlessly.",
            formats: ["ZIP", "RAR", "7Z", "TAR", "TAR.GZ", "TAR.BZ2", "TAR.XZ", "GZ", "BZ2", "XZ"],
            popularConversions: [
                { from: "RAR", to: "ZIP", label: "Open RAR without WinRAR", tag: "Popular" },
                { from: "7Z", to: "ZIP", label: "Universal OS compatibility", tag: "Easy" },
                { from: "TAR.GZ", to: "ZIP", label: "Linux archive to Windows & Mac", tag: "DevOps" },
                { from: "ZIP", to: "7Z", label: "High ratio LZMA compression", tag: "Compact" }
            ],
            highlight: [
                "Repackage RAR and 7Z archives into standard ZIP without extra software",
                "Seamless conversion between Unix tarballs (TAR.GZ, TAR.XZ) and ZIP",
                "Preserves internal directory hierarchies and file permissions"
            ]
        },
        {
            category: "Data",
            icon: Database,
            tagline: "Structured data, any format",
            formatCount: 10,
            pathCount: 24,
            discoverPath: "/discover/data",
            description: "Transform structured datasets across 10 formats and 24 conversion paths. Essential for data engineers, analysts, backend developers, and BI workflows.",
            formats: ["CSV", "JSON", "XLSX", "PARQUET", "YAML", "YML", "XML", "NDJSON", "TSV", "FEATHER"],
            popularConversions: [
                { from: "XLSX", to: "CSV", label: "Clean spreadsheet export", tag: "Popular" },
                { from: "CSV", to: "JSON", label: "API & web ready payload", tag: "Dev" },
                { from: "CSV", to: "PARQUET", label: "Columnar big data storage", tag: "Data Eng" },
                { from: "JSON", to: "YAML", label: "Human readable config", tag: "Config" }
            ],
            highlight: [
                "Instant Excel (XLSX) to CSV, JSON, or Apache Parquet conversion",
                "Big data columnar support with Apache Parquet and Feather formats",
                "Developer ready config transformations across JSON, YAML, XML, and NDJSON"
            ]
        }
    ]
};

/**
 * FlexiFile brand system: white theme, one flat color per category.
 * Classes are written out in full so Tailwind can detect them.
 *   solid: filled active state, text: accent text, soft: tinted background,
 *   border: tinted border, dot: small marker
 */
export const categoryColors = {
    Documents: { solid: "bg-blue-600 text-white", text: "text-blue-600", soft: "bg-blue-50", border: "border-blue-200", dot: "bg-blue-600", hover: "hover:bg-blue-700" },
    Images: { solid: "bg-purple-600 text-white", text: "text-purple-600", soft: "bg-purple-50", border: "border-purple-200", dot: "bg-purple-600", hover: "hover:bg-purple-700" },
    "Audio & Video": { solid: "bg-orange-500 text-white", text: "text-orange-600", soft: "bg-orange-50", border: "border-orange-200", dot: "bg-orange-500", hover: "hover:bg-orange-600" },
    Archives: { solid: "bg-green-600 text-white", text: "text-green-600", soft: "bg-green-50", border: "border-green-200", dot: "bg-green-600", hover: "hover:bg-green-700" },
    Data: { solid: "bg-indigo-600 text-white", text: "text-indigo-600", soft: "bg-indigo-50", border: "border-indigo-200", dot: "bg-indigo-600", hover: "hover:bg-indigo-700" }
};