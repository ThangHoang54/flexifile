import { FileText, Image, Film, Package } from "lucide-react";

export const articleIndexData = {
  title: "The Digital Toolkit: Formats that Run the Modern World",
  subtitle: "Explore the essential file standards that define documents, images, video, and data storage.",
};

export const featuredArticles = [
  {
    id: "documents",
    title: "Document Formats",
    description: "From TXT's simplicity to PDF's consistency, explore the standards that shape how we read and write.",
    icon: FileText,
    theme: "text-blue-600",
    bgAccent: "bg-blue-50",
    formats: ["PDF", "DOCX", "Markdown", "TXT"],
    link: "/discover/documents",
  },
  {
    id: "images",
    title: "Image Formats",
    description: "The battle between quality and size: understanding JPG, PNG, WebP, and GIF for web performance and fidelity.",
    icon: Image,
    theme: "text-orange-600",
    bgAccent: "bg-orange-50",
    formats: ["WebP", "JPG", "PNG", "GIF"],
    link: "/discover/images",  
  },
  {
    id: "media",
    title: "Audio & Video Formats",
    description: "Decoding the streaming revolution with MP4, MP3, and the legacy of high-quality, large-file AVI.",
    icon: Film,
    theme: "text-red-600",
    bgAccent: "bg-red-50",
    formats: ["MP4", "MP3", "AVI", "AAC"],
    link: "/discover/media"
  },
  {
    id: "archives",
    title: "Archive & Compression",
    description: "How data is bundled and shrunk: mastering the utility of ZIP, TAR, and GZ for efficient transfer and backup.",
    icon: Package,
    theme: "text-purple-600",
    bgAccent: "bg-purple-50",
    formats: ["ZIP", "TAR", "GZ", "7Z"],
    link: "/discover/archives"
  },
];