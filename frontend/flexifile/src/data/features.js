import { FileText, Image as ImageIcon, Film, Archive, Database } from 'lucide-react';

export const featuresData = {
    title: "What can FlexiFile Do?",
    subtitle: "Powerful, privacy-first conversions for every need - study, work or play.",
    features: [
        {
            category: "Documents",
            icon: FileText, 
            tagline: "From classroom to boardroom",
            description: "Convert between 12 formats. Perfect for reports, resumes, ebooks, presentations, and publishing online.",
            highlight: [
                "12 formats: PDF, DOCX, EPUB, PPTX & more",
                "Preserve formatting across conversions",
                "Markdown for developers & technical writers"
            ]
        },
        {
            category: "Images",
            icon: ImageIcon, 
            tagline: "Pictures that fit anywhere",
            description: "Transform between 15 formats. Ideal for photographers, designers, bloggers, and social media.",
            highlight: [
                "15 formats: SVG, HEIC, PSD, RAW & more",
                "Convert Apple HEIC to universal formats",
                "Professional PSD & RAW file support"
            ]
        },
        {
            category: "Audio & Video",
            icon: Film,
            tagline: "Sound & motion, simplified",
            description: "Convert between 20 audio formats. Perfect for music lovers, podcasters, and audio professionals.",
            highlight: [
                "20 formats: MP3, MP4, WAV, AVI & more",
                "Lossless FLAC for audiophiles",
                "Extract audio from any video file"
            ]
        },
        {
            category: "Archives",
            icon: Archive, 
            tagline: "Pack it up, unzip it fast",
            description: "Convert between 10 archive formats. Move projects, back up data, or share large files effortlessly.",
            highlight: [
                "10 formats: ZIP, 7Z, TAR, RAR & more",
                "Extract RAR files without WinRAR",
                "Cross-platform compatibility guaranteed"
            ]
        },
        {
            category: "Data",
            icon: Database, 
            tagline: "Structured data, any format",
            description: "Convert between 10 data formats. Essential for developers, analysts, and automation workflows.",
            highlight: [
                "10 formats: CSV, JSON, XLSX, Parquet & more",
                "Excel to CSV in seconds",
                "Developer-friendly JSON & YAML support"
            ]
        }
    ]
};

export const gradientMap = {
    Documents: "from-blue-500 to-cyan-500",
    Images: "from-purple-500 to-pink-500",
    "Audio & Video": "from-orange-500 to-red-500",
    Archives: "from-green-500 to-emerald-500",
    Data: "from-indigo-500 to-violet-500"
};

export const bgColorMap = {
    Documents: "bg-blue-50",
    Images: "bg-purple-50",
    "Audio & Video": "bg-orange-50",
    Archives: "bg-green-50",
    Data: "bg-indigo-50"
};