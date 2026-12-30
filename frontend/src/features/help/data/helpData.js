export const categories = ["All", "Conversion", "General", "Privacy", "Troubleshooting", "Contact"];

export const quickLinks = [
    { icon: "Book", title: "Format Guides", desc: "Browse all 73 supported file formats", to: "/discover" },
    { icon: "Zap", title: "File Converter", desc: "Upload, pick a format, and download", to: "/convert" },
    { icon: "ShieldCheck", title: "Security & Privacy", desc: "How the 30-minute automatic file purge works", to: "/security" },
];

export const faqs = [
    {
        icon: "CloudUpload",
        question: "How do I convert a file?",
        answer: "Open the Convert page, upload your file, choose an output format from the list, and click Convert File Now.",
        category: "Conversion",
    },
    {
        icon: "FileType",
        question: "Which file types are supported?",
        answer: "FlexiFile supports 73 formats across Documents, Images, Audio & Video, Archives, and Data, covering 163 conversion paths.",
        category: "General",
    },
    {
        icon: "ShieldCheck",
        question: "Is my file data kept private?",
        answer: "Files are encrypted in transit over TLS and deleted automatically from our servers 30 minutes after conversion. We do not inspect or share file contents.",
        category: "Privacy",
    },
    {
        icon: "AlertTriangle",
        question: "Why did my conversion fail?",
        answer: "Conversions usually fail if the source file is corrupted, password-protected, larger than 100 MB, or uses an unsupported extension.",
        category: "Troubleshooting",
    },
    {
        icon: "Mail",
        question: "Where can I get help?",
        answer: "Open the Flexi assistant in the bottom-right corner of any page to ask about formats, limits, or conversion errors.",
        category: "Contact",
    },
];
