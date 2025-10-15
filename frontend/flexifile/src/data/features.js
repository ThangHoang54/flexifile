import { FileText, Image, Film, Archive } from 'lucide-react';

export const featuresData = {
    title: "What can FlexiFile Do?",
    subtitle: "Powerful, privacy-first conversions for every need - study, work or play.",
    features: [
        {
            category: "Documents",
            icon: FileText,
            tagline: "From classroom to boardroom",
            description: "Convert between DOCX, PDF, TXT, and Markdown with ease. Perfect for reports, resumes, study notes, or publishing online.",
            highlight: [
                "Preserve formatting across formats",
                "Lightweight TXT for distraction-free reading",
                "Markdown for developers & writers"
            ]
        },
        {
            category: "Images",
            icon: Image,
            tagline: "Pictures that fit anywhere",
            description: "Switch between JPG, PNG, WebP, and GIF without losing quality with ease. Ideal for designers, bloggers, and social sharing.",
            highlight: [
                "Compress for faster websites",
                "Transparent PNG for clean designs",
                "GIFs for fun & motion"
            ]
        },
        {
            category: "Audio & Video",
            icon: Film,
            tagline: "Sound & motion, simplified",
            description: "Extract MP3 from MP4, convert AVI to MP3, and convert between AVI & MP4 or optimize files for any device. Great for students, content creators, and professionals.",
            highlight: [
                "Save lectures as MP3 audio",
                "Shrink video sizes for sharing",
                "Cross-device format support"
            ]
        },
        {
            category: "Archives",
            icon: Archive,
            tagline: "Pack it up, unzip it fast",
            description: "Easily convert between ZIP, TAR, and GZ formats. Move projects, back up data, or share large files effortlessly.",
            highlight: [
                "One-click unpack & repack",
                "Cross-platform compatibility",
                "Lightweight storage with GZ"
            ]
        }
    ]
};

export const gradientMap = {
    Documents: "from-blue-500 to-cyan-500",
    Images: "from-purple-500 to-pink-500",
    "Audio & Video": "from-orange-500 to-red-500",
    Archives: "from-green-500 to-emerald-500"
};

export const bgColorMap = {
    Documents: "bg-blue-50",
    Images: "bg-purple-50",
    "Audio & Video": "bg-orange-50",
    Archives: "bg-green-50"
};