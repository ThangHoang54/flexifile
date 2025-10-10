import hero from "../assets/article/archive/hero.jpg";
import { Package, Archive, FileDown } from "lucide-react";

const zip_video = "https://www.youtube.com/watch?v=1sV-3-vPx3I";
const tar_video = "https://www.youtube.com/watch?v=ArHXYO-Ktzs";
const gz_video = "https://www.youtube.com/watch?v=NLtt4S9ErIA";

export const archiveData = {
  title: "The Art of Bundling: A Guide to Archive Formats",
  subtitle: "Understanding ZIP, TAR, and GZ for efficient data transfer, storage, and software distribution.",
  heroImage: hero, 
};

export const timelineEvents = [
  { year: "1979", title: "TAR (Tape Archive) Emerges", description: "Created for Unix systems to write files sequentially to magnetic tape." },
  { year: "1989", title: "GZIP (GNU Zip) Created", description: "The GZ compression algorithm is introduced as a free replacement for the 'compress' utility." },
  { year: "1989", title: "PKZIP/ZIP Format Released", description: "Phil Katz releases the ZIP file format, making archiving simple and popular on PCs." },
  { year: "1992", title: "TAR + GZ Becomes Standard", description: "The combination of TAR (bundling) and GZ (compressing) forms the .tar.gz common in Linux/Unix." },
  { year: "2000s+", title: "ZIP Dominates PC Transfers", description: "Built-in operating system support makes ZIP the primary archive format for email and downloads." },
];

export const mainSections = [
  {
    id: "zip",
    title: "ZIP",
    subtitle: "The Cross-Platform Compression King",
    Icon: Package,
    color: "text-yellow-600",
    accent: "bg-yellow-50",
    video: zip_video,
    alt: "The dark history of Zip files",
    description: [
      "ZIP is the most widely recognized and supported archive format globally. It combines file bundling (packaging multiple files into one) and lossless compression into a single operation. Its simplicity and native support across Windows, macOS, and Linux have made it the default format for file sharing.",
      "A key advantage is that it often supports multiple compression algorithms, although the most common is DEFLATE. It also allows for optional password protection and splitting large archives into smaller parts."
    ],
    features: ["Combines bundling and compression", "Native OS support (Windows/Mac)", "Lossless DEFLATE compression", "Optional password protection"],
    pros: ["Easiest to share and open universally", "Simple, one-step creation process", "Excellent compression ratio for common files (text, spreadsheets)"],
    cons: ["Not the most aggressive compressor (e.g., beaten by 7z, RAR)", "Can be inefficient for archives containing already-compressed files (JPGs, MP4s)"],
  },
  {
    id: "tar",
    title: "TAR (Tape Archive)",
    subtitle: "The Unix Bundling Specialist",
    Icon: Archive,
    color: "text-green-700",
    accent: "bg-green-100",
    video: tar_video, 
    alt: "Why are Tarballs still a thing?",
    description: [
      "TAR stands for Tape ARchive. It originated as a utility to stream files to magnetic tape in a sequential, reliable manner. Crucially, TAR files are not compressed on their own; their sole function is to take multiple files and directories and merge them into a single file, preserving metadata (permissions, timestamps, ownership).",
      "Because TAR is only a bundling tool, it is almost always paired with a separate compression utility like GZIP or BZIP2, resulting in files like .tar.gz or .tar.bz2. This separation of duties is key to the Unix philosophy."
    ],
    features: ["Pure bundling (no compression)", "Preserves file system metadata (permissions)", "Sequential file stream", "Foundational to Unix/Linux distributions"],
    pros: ["Reliable for backing up file systems", "Allows separate, stackable compression methods", "Easy to manage via command line"],
    cons: ["Files are uncompressed and large by default", "Requires a separate step for compression", "Less intuitive for novice PC users than ZIP"],
  },
  {
    id: "gz",
    title: "GZ (Gzip)",
    subtitle: "The Efficient Compressor",
    Icon: FileDown,
    color: "text-blue-500",
    accent: "bg-blue-50",
    video: gz_video, 
    alt: "GZ file compression in 100 seconds",
    description: [
      "Gzip (GNU Zip) is a popular utility and format known for its fast and efficient lossless compression. Unlike ZIP, GZ is designed to compress a single file, which is why it's commonly applied after a TAR file has bundled a directory.",
      "The GZ compression algorithm (based on DEFLATE) is highly optimized for speed and works exceptionally well on text files, logs, and uncompressed archives (like TAR). It is the standard method for compressing web data, delivered via HTTP compression to speed up website loading."
    ],
    features: ["Fast, lossless compression algorithm", "Designed for single-file compression", "Standard for web (HTTP) compression", "Used primarily with TAR files (`.tar.gz`)"],
    pros: ["Excellent speed-to-compression ratio", "Essential for web performance optimization", "Highly stable and standardized on Linux systems"],
    cons: ["Cannot bundle multiple files on its own", "Requires a secondary tool (like TAR) for archiving directories", "Compression is generally moderate compared to modern alternatives"],
  }
];