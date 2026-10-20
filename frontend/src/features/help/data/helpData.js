export const categories = ["All", "Conversion", "General", "Privacy", "Troubleshooting", "Contact"];

export const quickLinks = [
    { icon: "Book", title: "Format Encyclopedia", desc: "Explore all 73 supported file formats", to: "/discover" },
    { icon: "Zap", title: "Quick Converter", desc: "Convert any file in 3 simple steps", to: "/convert" },
    { icon: "ShieldCheck", title: "Security & Privacy", desc: "Learn about 30 minute automatic file purge", to: "/security" },
];

export const faqs = [
    {
        icon: "CloudUpload",
        question: "How do I convert my file?",
        answer: "It is a simple 3 step process: Upload your file on the Convert page, select your desired output format, and click Convert File Now.",
        category: "Conversion",
    },
    {
        icon: "FileType",
        question: "Which file types are supported?",
        answer: "We support 73 file formats across 5 major categories (Documents, Images, Audio & Video, Archives, and Data) with 163 total conversion paths.",
        category: "General",
    },
    {
        icon: "ShieldCheck",
        question: "Is my file data secure?",
        answer: "Yes, 100%. All files are encrypted during transfer and are permanently deleted from our servers 30 minutes after conversion. We never inspect or share your data.",
        category: "Privacy",
    },
    {
        icon: "AlertTriangle",
        question: "Why did my conversion fail?",
        answer: "This is rare, but usually happens if the file is corrupted, password protected, exceeds the 100 MB limit, or has an unsupported extension.",
        category: "Troubleshooting",
    },
    {
        icon: "Mail",
        question: "How can I get instant support?",
        answer: "You can ask our built in Flexi Teammate assistant at the bottom right of any page for instant help, or reach out via our support channels.",
        category: "Contact",
    },
];