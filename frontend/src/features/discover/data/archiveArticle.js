import { Package, Archive, FileDown, HardDrive, FolderArchive, Layers } from "lucide-react";

const cloudinaryBase = import.meta.env.VITE_CLOUDINARY_BASE;

const zip_video = "https://www.youtube.com/watch?v=1sV-3-vPx3I";
const tar_video = "https://www.youtube.com/watch?v=Euub2EAt8jQ";
const gz_video = "https://www.youtube.com/watch?v=NLtt4S9ErIA";
const bz2_video = "https://www.youtube.com/watch?v=V_EnfrxZlNE";
const xz_video = "https://www.youtube.com/watch?v=05pMg5fyamQ";
const seven_z_image = "https://cleanerone.trendmicro.com/blog/wp-content/uploads/2022/10/7z-cover-1024x576.jpg";
const rar_video = "https://www.youtube.com/watch?v=fTgZRVVr3_Y";
const tar_gz_video = "https://www.youtube.com/watch?v=ArHXYO-Ktzs";
const tar_bz2_video = "https://www.youtube.com/watch?v=UmuhSXe0LGU";
const tar_xz_video = "https://www.youtube.com/watch?v=IBv_I8VUnIA";

export const archiveData = {
  title: "The Art of Bundling: A Guide to Archive Formats",
  subtitle: "Understanding 10 archive formats from ZIP and TAR to 7Z and RAR for efficient data transfer, storage, and software distribution.",
  heroImage: `${cloudinaryBase}v1761573268/hero_cj8z60.jpg`,
};

export const timelineEvents = [
  { year: "1979", title: "TAR (Tape Archive) Emerges", description: "Created for Unix systems to write files sequentially to magnetic tape." },
  { year: "1984", title: "GZIP Compression Algorithm", description: "The LZ77 algorithm forms the basis for future GZ compression." },
  { year: "1989", title: "PKZIP and ZIP Format Released", description: "Phil Katz releases the ZIP file format, making archiving simple and popular on PCs." },
  { year: "1992", title: "GZIP (GNU Zip) Standardized", description: "The GZ compression format is officially released as a free replacement for compress." },
  { year: "1992", title: "TAR + GZ Becomes Standard", description: "The combination of TAR (bundling) and GZ (compressing) forms the .tar.gz common in Linux and Unix." },
  { year: "1993", title: "RAR Archiver Introduced", description: "Eugene Roshal creates WinRAR with superior compression ratios." },
  { year: "1996", title: "BZIP2 Released", description: "Julian Seward introduces BZ2 compression with better ratios than GZ." },
  { year: "1999", title: "7Z Format Arrives", description: "Igor Pavlov releases the 7Z format with the highly efficient LZMA compression algorithm." },
  { year: "2009", title: "XZ Utils Released", description: "LZMA2 algorithm in XZ format provides excellent compression for large files." },
  { year: "2000s+", title: "ZIP Dominates PC Transfers", description: "Built in operating system support makes ZIP the primary archive format for email and downloads." },
];

export const mainSections = [
  {
    id: "zip",
    title: "ZIP",
    subtitle: "The Cross Platform Compression King",
    Icon: Package,
    color: "text-yellow-600",
    accent: "bg-yellow-50",
    video: zip_video,
    alt: "The history of Zip files",
    description: [
      "ZIP is the most widely recognized and supported archive format globally. It combines file bundling (packaging multiple files into one) and lossless compression into a single operation. Its simplicity and native support across Windows, macOS, and Linux have made it the default format for file sharing.",
      "A key advantage is that it often supports multiple compression algorithms, although the most common is DEFLATE. It also allows for optional password protection and splitting large archives into smaller parts."
    ],
    features: ["Combines bundling and compression", "Native OS support (Windows, Mac, Linux)", "DEFLATE compression algorithm", "Optional password protection"],
    pros: ["Easiest to share and open universally", "Simple single step creation process", "Excellent compression ratio for common files", "No additional software needed on modern systems"],
    cons: ["Not the most aggressive compressor (outperformed by 7Z and XZ)", "Can be inefficient for already compressed files (JPGs, MP4s)", "Limited compression customization"],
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
      "TAR stands for Tape Archive. It originated as a utility to stream files to magnetic tape in a sequential, reliable manner. Crucially, TAR files are not compressed on their own. Their sole function is to take multiple files and directories and merge them into a single file, preserving metadata (permissions, timestamps, ownership).",
      "Because TAR is only a bundling tool, it is almost always paired with a separate compression utility like GZIP, BZIP2, or XZ, resulting in files like .tar.gz, .tar.bz2, or .tar.xz. This separation of duties is key to the Unix philosophy of specialized tools."
    ],
    features: ["Pure bundling (no compression)", "Preserves file system metadata (permissions)", "Sequential file stream", "Foundational to Unix and Linux distributions"],
    pros: ["Reliable for backing up file systems", "Preserves Unix permissions and ownership", "Allows separate, stackable compression methods", "Easy to manage via command line"],
    cons: ["Files are uncompressed and large by default", "Requires a separate step for compression", "Less intuitive for novice users than ZIP"],
  },
  {
    id: "gz",
    title: "GZ (Gzip) & TAR.GZ",
    subtitle: "The Fast Compression Standard",
    Icon: FileDown,
    color: "text-blue-500",
    accent: "bg-blue-50",
    video: gz_video,
    alt: "GZ file compression in 100 seconds",
    description: [
      "Gzip (GNU Zip) is a popular utility and format known for its fast and efficient lossless compression. Unlike ZIP, GZ is designed to compress a single file or stream, which is why it is commonly applied after a TAR file has bundled a directory into .tar.gz (often called a 'tarball').",
      "The GZ compression algorithm (based on DEFLATE and LZ77) is highly optimized for speed and works exceptionally well on text files, logs, and uncompressed archives. It is the standard method for compressing web data, delivered via HTTP compression to speed up website loading."
    ],
    features: ["Fast, lossless compression algorithm", "DEFLATE (LZ77) based", "Standard for web (HTTP) compression", "Used primarily with TAR files (.tar.gz)"],
    pros: ["Excellent speed and compression balance", "Essential for web performance optimization", "Highly stable and standardized on Linux", "Very fast decompression"],
    cons: ["Cannot bundle multiple files on its own", "Requires a secondary tool (like TAR) for archiving directories", "Moderate compression compared to BZ2 or XZ"],
  },
  {
    id: "bz2",
    title: "BZ2 (Bzip2) & TAR.BZ2",
    subtitle: "Superior Compression, Slower Speed",
    Icon: HardDrive,
    color: "text-indigo-600",
    accent: "bg-indigo-50",
    video: bz2_video,
    alt: "How to open BZ2 files",
    description: [
      "Bzip2 is a compression algorithm that achieves better compression ratios than Gzip by using the Burrows Wheeler transform and Huffman coding. It is particularly effective for text files and source code, often producing archives 10% to 15% smaller than GZ.",
      "The trade off is speed: BZ2 is significantly slower to compress and decompress than GZ. It is commonly used in the form of .tar.bz2 files for software distribution where download size is more important than extraction speed. Many Linux distributions offer both .tar.gz and .tar.bz2 variants."
    ],
    features: ["Burrows Wheeler compression", "Better ratios than GZ (10% to 15% smaller)", "Used with TAR (.tar.bz2)", "Block based compression"],
    pros: ["Superior compression vs Gzip", "Excellent for text and source code", "Good for slow connections where size matters", "Reliable and stable"],
    cons: ["Much slower compression and decompression", "Higher memory usage", "Less common than GZ", "Speed penalty may not justify size savings"],
  },
  {
    id: "xz",
    title: "XZ (LZMA2) & TAR.XZ",
    subtitle: "Maximum Compression Efficiency",
    Icon: Layers,
    color: "text-purple-600",
    accent: "bg-purple-50",
    video: xz_video,
    alt: "The History of XZ Compression",
    description: [
      "XZ is a modern compression format that uses the LZMA2 algorithm to achieve some of the best compression ratios available. It significantly outperforms both GZ and BZ2, often producing archives 20% to 30% smaller than Gzip while maintaining reasonable decompression speeds.",
      "XZ has become increasingly popular for Linux software distribution (kernel source, system packages) and large backups where storage efficiency is critical. The format .tar.xz is now common alongside or replacing .tar.gz and .tar.bz2 for many projects."
    ],
    features: ["LZMA2 compression algorithm", "Best compression ratios (20% to 30% better than GZ)", "Reasonable decompression speed", "Used with TAR (.tar.xz)"],
    pros: ["Excellent compression efficiency", "Good for large file archives", "Becoming Linux standard", "Fast decompression (faster than BZ2)"],
    cons: ["Very slow compression", "High memory requirements during compression", "Less universal support than GZ", "Not suitable for quick backups"],
  },
  {
    id: "7z",
    title: "7Z",
    subtitle: "High Compression Open Standard",
    Icon: FolderArchive,
    color: "text-orange-600",
    accent: "bg-orange-50",
    image: seven_z_image,
    alt: "7Z Archive Format",
    description: [
      "7Z is a high efficiency archive format designed to provide superior compression ratios using the LZMA algorithm. It is an open source format that typically outperforms ZIP by 30% to 70% in compression efficiency while supporting modern features like solid compression and encryption.",
      "7Z excels when compressing many similar files together (solid compression), making it ideal for software distributions, document archives, and backups. While not as universally supported as ZIP, compatible extraction software is free and widely available for all major platforms."
    ],
    features: ["LZMA and LZMA2 compression", "Solid compression for similar files", "Strong AES 256 encryption", "Open architecture supports multiple codecs"],
    pros: ["Best compression ratios among common formats", "Excellent for large archives", "Free and open source", "Strong encryption support"],
    cons: ["Slower compression than ZIP", "Requires compatible archiver software", "Less universal than ZIP", "Solid compression makes partial extraction slower"],
  },
  {
    id: "rar",
    title: "RAR (Roshal Archive)",
    subtitle: "Proprietary High Performance Compression",
    Icon: Package,
    color: "text-red-600",
    accent: "bg-red-50",
    video: rar_video,
    alt: "WinRAR and the 40 day trial",
    description: [
      "RAR is a proprietary archive format developed by Eugene Roshal for the WinRAR software. It offers excellent compression ratios, particularly with the RAR5 version, and includes advanced features like recovery records (for repairing damaged archives), solid compression, and multi volume archives.",
      "While RAR compression requires licensed WinRAR software, extraction is freely available through various tools. RAR was extremely popular in the file sharing era due to its efficiency and recovery features, though its proprietary nature has limited its adoption compared to open formats like 7Z."
    ],
    features: ["Proprietary compression algorithm", "Recovery records for damaged files", "Multi volume archive support", "Strong encryption (AES 256)"],
    pros: ["Excellent compression ratios (especially RAR5)", "Recovery records can repair damaged archives", "Well established and mature", "Good multi volume splitting"],
    cons: ["Proprietary format (paid compression)", "Free extraction only", "Less relevant with open alternatives (7Z)", "Slower than ZIP"],
  },
  {
    id: "tar-gz",
    title: "TAR.GZ (Tarball)",
    subtitle: "The Linux Software Standard",
    Icon: Archive,
    color: "text-teal-600",
    accent: "bg-teal-50",
    video: tar_gz_video,
    alt: "Why are Tarballs still a thing",
    description: [
      "TAR.GZ, often called a 'tarball', is the combination of TAR bundling and GZIP compression. It is the de facto standard for distributing software source code, system backups, and file collections on Unix and Linux systems. The process involves first creating a TAR archive, then compressing it with GZIP.",
      "This two step approach allows for flexible compression: you can easily swap GZIP for BZIP2 (tar.bz2) or XZ (tar.xz) based on your priority between speed and size. The preservation of Unix file attributes (permissions, ownership) makes TAR.GZ essential for system administration and software deployment."
    ],
    features: ["TAR bundling + GZIP compression", "Preserves Unix file attributes", "Standard for Linux software distribution", "Fast compression and extraction"],
    pros: ["Universal Linux and Unix support", "Fast and efficient", "Preserves file permissions and structure", "Easy to create and extract via command line"],
    cons: ["Two step process (tar then gzip)", "Less convenient for Windows users", "Cannot update files without recreating", "No built in encryption"],
  },
  {
    id: "tar-bz2",
    title: "TAR.BZ2",
    subtitle: "Size Optimized Tarballs",
    Icon: HardDrive,
    color: "text-cyan-600",
    accent: "bg-cyan-50",
    video: tar_bz2_video,
    alt: "How to easily install tar.bz2 files in any Linux computer?",
    description: [
      "TAR.BZ2 combines TAR's bundling capabilities with BZIP2's superior compression algorithm. It produces smaller archives than TAR.GZ (typically 10% to 15% smaller) at the cost of slower compression and decompression speeds.",
      "TAR.BZ2 was popular when bandwidth and storage were more constrained, particularly for large software distributions where download size mattered more than extraction time. Today, it is less common as internet speeds have improved and TAR.XZ offers even better compression."
    ],
    features: ["TAR bundling + BZIP2 compression", "Better compression than TAR.GZ", "Preserves Unix attributes", "Block based compression"],
    pros: ["Smaller archives than TAR.GZ", "Good for limited bandwidth scenarios", "Reliable and mature", "Preserves file metadata"],
    cons: ["Significantly slower than TAR.GZ", "Being superseded by TAR.XZ", "Higher CPU and memory usage", "Speed penalty often not worth size savings"],
  },
  {
    id: "tar-xz",
    title: "TAR.XZ",
    subtitle: "Modern Maximum Compression",
    Icon: Layers,
    color: "text-violet-600",
    accent: "bg-violet-50",
    video: tar_xz_video,
    alt: "How to install tar.xz file in any Linux Computer?",
    description: [
      "TAR.XZ represents the modern evolution of the tarball format, combining TAR's bundling with XZ's LZMA2 compression algorithm. It achieves the best compression ratios of the TAR variants, typically 20% to 30% smaller than TAR.GZ, making it ideal for large software distributions and backups.",
      "TAR.XZ has become increasingly standard in Linux distributions (Linux kernel source, package repositories) as storage efficiency becomes more important. While compression is slow, decompression is reasonably fast, making it practical for distribution where files are compressed once but extracted many times."
    ],
    features: ["TAR bundling + XZ and LZMA2 compression", "Best compression ratios", "Preserves Unix attributes", "Modern Linux standard"],
    pros: ["Smallest archive sizes", "Becoming Linux distribution standard", "Fast enough decompression", "Excellent for software distribution"],
    cons: ["Very slow compression", "High memory requirements", "Less universal than TAR.GZ", "Overkill for small or frequently changing archives"],
  },
];