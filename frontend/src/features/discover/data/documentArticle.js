import { FileText, Type, FileJson, FileBadge, BookOpen, FileCode } from "lucide-react";

const cloudinaryBase = import.meta.env.VITE_CLOUDINARY_BASE;

const txt_video = "https://www.youtube.com/watch?v=Lq9KXnU4_yE";
const md_video = "https://www.youtube.com/watch?v=f49LJV1i-_w";
const html_video = "https://www.youtube.com/watch?v=ok-plXXHlWw";
const pdf_video = "https://www.youtube.com/watch?v=J5PKmZvfaVE";
const docx_video = "https://www.youtube.com/watch?v=pQrcYmESXlo";
const odt_video = "https://www.youtube.com/watch?v=rB7MWyEJSGw";
const rtf_video = "https://www.youtube.com/watch?v=bcSlzstPqO8";
const epub_video = "https://www.youtube.com/watch?v=vOskgpf1P10";
const mobi_video = "https://www.youtube.com/watch?v=GQEzMnYG8Hk";
const tex_video = "https://www.youtube.com/watch?v=9eLjt5Lrocw";
const pptx_video = "https://www.youtube.com/watch?v=Hjz6QRQ9kvc";

export const documentData = {
  title: "The Evolution of Digital Documents",
  subtitle: "From raw text to interactive pages, a journey through 11 document formats that define how we read, write, and share information.",
  heroImage: `${cloudinaryBase}v1761573243/hero_kpcfst.jpg`,
};

export const timelineEvents = [
  { year: "1960s", title: "The Birth of Plain Text (TXT)", description: "The foundation is laid with character encoding standards like ASCII." },
  { year: "1983", title: "Microsoft Word Arrives", description: "WYSIWYG editing brings rich text formatting to the masses." },
  { year: "1987", title: "RTF Standard Released", description: "Microsoft creates Rich Text Format for cross platform document exchange." },
  { year: "1991", title: "HTML Revolutionizes Publishing", description: "Tim Berners Lee introduces HyperText Markup Language for the World Wide Web." },
  { year: "1993", title: "Adobe Introduces PDF", description: "A universal standard for fixed layout documents is born." },
  { year: "1999", title: "EPUB for Digital Books", description: "The electronic publication standard revolutionizes digital reading." },
  { year: "2004", title: "Markdown is Created", description: "John Gruber releases a simple, web first writing syntax." },
  { year: "2006", title: "OpenDocument Format (ODF)", description: "ISO standardizes ODT as an open alternative to proprietary formats." },
  { year: "2007", title: "The .DOCX Era Begins", description: "Microsoft shifts to an open, XML based format, improving compatibility." },
  { year: "2012", title: "MDX Extends Markdown", description: "Interactive components merge with Markdown for modern documentation." },
];

export const mainSections = [
  {
    id: "txt",
    title: "Plain Text (TXT)",
    subtitle: "The Humble Foundation",
    Icon: FileText,
    color: "text-slate-500",
    accent: "bg-slate-100",
    video: txt_video,
    alt: "Binary vs Text file serialization",
    description: [
      "The TXT file is the bedrock of digital text. Containing only raw characters based on standards like ASCII or UTF 8, it has no hidden formatting. This simplicity is its greatest strength, ensuring universal compatibility across every device and operating system imaginable.",
      "Born in the era of mainframes, its primary use was for source code, configuration files, and simple notes. It remains indispensable for developers and system administrators today."
    ],
    features: ["Universal compatibility", "Minimal file size", "Human readable", "No vendor lock in"],
    pros: ["Opens on any device", "Extremely lightweight", "Perfect for code and data"],
    cons: ["No text formatting (bold, italics)", "Cannot embed images or media", "Visually plain for documents"],
  },
  {
    id: "markdown",
    title: "Markdown (MD) & MDX",
    subtitle: "Simplicity Meets Structure",
    Icon: Type,
    color: "text-indigo-500",
    accent: "bg-indigo-50",
    video: md_video,
    alt: "What is Markdown?",
    description: [
      "Created in 2004 by John Gruber, Markdown was designed to be as easy to read and easy to write as possible. It provides a simple syntax to add formatting elements to plain text documents, which can then be converted into structurally valid HTML.",
      "MDX extends Markdown by allowing you to embed JSX (React components) directly in your content. This powerful combination makes it the go to format for modern documentation sites, blogs, and technical writing that needs interactive elements."
    ],
    features: ["Intuitive, readable syntax", "Converts directly to HTML", "Platform agnostic", "Supports code blocks and links", "MDX adds component support"],
    pros: ["Easy to learn and write", "Clean, clutter free source", "Version control friendly (Git)", "MDX enables interactive documentation"],
    cons: ["Not standardized (flavors exist)", "Limited formatting options", "Not suitable for complex print layouts"],
  },
  {
    id: "html",
    title: "HTML (HyperText Markup Language)",
    subtitle: "The Web's Native Language",
    Icon: FileCode,
    color: "text-orange-600",
    accent: "bg-orange-50",
    video: html_video,
    alt: "HTML in 100 seconds",
    description: [
      "HTML is the standard markup language for creating web pages and applications. Developed by Tim Berners Lee in 1991, it structures content using tags that define headings, paragraphs, links, images, and interactive elements.",
      "Unlike static document formats, HTML is designed for interactivity and hyperlinking. Combined with CSS for styling and JavaScript for behavior, it forms the foundation of the modern web, making it essential for any content destined for online viewing."
    ],
    features: ["Semantic structure with tags", "Supports hyperlinks and multimedia", "Compatible with CSS and JavaScript", "Platform independent web standard"],
    pros: ["Native to all web browsers", "Highly flexible and extensible", "Excellent for interactive content", "SEO friendly structure"],
    cons: ["Requires CSS for visual styling", "Can be verbose for simple documents", "Browser compatibility variations"],
  },
  {
    id: "pdf",
    title: "Portable Document Format (PDF)",
    subtitle: "Perfection in Presentation",
    Icon: FileBadge,
    color: "text-red-500",
    accent: "bg-red-50",
    video: pdf_video,
    alt: "The Story of PDF: Beyond Camelot",
    description: [
      "Invented by Adobe, the PDF was created to solve a simple problem: ensuring a document looks exactly the same everywhere, regardless of the software, hardware, or operating system used to view it. It is a digital snapshot of a document, preserving fonts, images, and layout with pixel perfect precision.",
      "Now an open standard (ISO 32000), PDF is the final destination for most documents. It is the format of choice for contracts, invoices, digital books, and forms, valued for its reliability, security, and universal consistency."
    ],
    features: ["Fixed, consistent layout", "Embeds fonts, images, and media", "Security features (passwords, signatures)", "Interactive form fields"],
    pros: ["Looks identical everywhere", "Highly secure and read only", "Compressible file size"],
    cons: ["Difficult to edit", "Can be inaccessible to screen readers", "Not ideal for responsive web viewing"],
  },
  {
    id: "docx",
    title: "Microsoft Word (DOCX)",
    subtitle: "The Office Revolution",
    Icon: FileJson,
    color: "text-blue-600",
    accent: "bg-blue-50",
    video: docx_video,
    alt: "Evolution of Word Processing from 9 BC to 2020",
    description: [
      "Microsoft Word brought the power of desktop publishing to everyone. Its 'What You See Is What You Get' (WYSIWYG) editor allowed users to create visually complex documents with different fonts, colors, tables, and embedded images without writing a single line of code.",
      "The shift from the binary .doc to the XML based .docx format in 2007 made it more robust, secure, and interoperable. It remains the undisputed king of office documents, reports, and academic papers."
    ],
    features: ["Rich WYSIWYG editor", "Advanced styling and layout tools", "Collaboration and commenting features", "Template support"],
    pros: ["Extremely powerful and feature rich", "Industry standard for business", "Easy for non technical users"],
    cons: ["Proprietary format", "Files can be large and fragile", "Inconsistent rendering across versions"],
  },
  {
    id: "odt",
    title: "OpenDocument Text (ODT)",
    subtitle: "The Open Standard Alternative",
    Icon: BookOpen,
    color: "text-green-600",
    accent: "bg-green-50",
    video: odt_video,
    alt: "OpenDocument Format",
    description: [
      "ODT is part of the OpenDocument Format (ODF) family, an ISO standardized, open alternative to proprietary office formats. Developed by OASIS and adopted by many governments and organizations worldwide, it ensures long term document accessibility without vendor lock in.",
      "Used primarily by LibreOffice and OpenOffice, ODT files are actually ZIP archives containing XML files, making them transparent and future proof. They offer similar rich formatting capabilities to DOCX while maintaining complete openness."
    ],
    features: ["ISO standardized format", "XML based structure", "Full word processing capabilities", "Open specification"],
    pros: ["Completely open and vendor neutral", "Government and education adoption", "Compatible with multiple office suites"],
    cons: ["Less common than DOCX in business", "Some formatting loss when converting to or from DOCX", "Fewer template resources available"],
  },
  {
    id: "rtf",
    title: "Rich Text Format (RTF)",
    subtitle: "Cross Platform Compatibility",
    Icon: FileText,
    color: "text-purple-600",
    accent: "bg-purple-50",
    video: rtf_video,
    alt: "Rich Text Format",
    description: [
      "Developed by Microsoft in 1987, RTF was designed as a universal interchange format that could preserve basic formatting while remaining readable across different word processors and platforms. Unlike binary formats, RTF files are actually text files with formatting commands embedded.",
      "RTF strikes a balance between plain text and full featured formats like DOCX. It supports bold, italics, colors, and basic tables, making it ideal for documents that need to be shared across different software without compatibility concerns."
    ],
    features: ["Text based format with embedded commands", "Cross platform compatibility", "Basic formatting support", "Readable in any text editor"],
    pros: ["Extremely portable across systems", "Smaller than DOCX for simple documents", "Supports basic rich formatting"],
    cons: ["Limited advanced features", "Can be verbose for complex formatting", "Less efficient than modern formats"],
  },
  {
    id: "epub",
    title: "EPUB (Electronic Publication)",
    subtitle: "The Digital Book Standard",
    Icon: BookOpen,
    color: "text-teal-600",
    accent: "bg-teal-50",
    video: epub_video,
    alt: "EPUB format",
    description: [
      "EPUB is the most widely supported digital book format, adopted by virtually every major reader except Amazon's Kindle. Developed by the International Digital Publishing Forum, it is designed specifically for reflowable content that adapts to different screen sizes.",
      "EPUB files are actually ZIP archives containing HTML, CSS, and images. This structure allows text to reflow dynamically, adjusting font size, margins, and layout to fit any device, from smartphones to tablets and dedicated digital readers."
    ],
    features: ["Reflowable text layout", "Supports images and multimedia", "Based on HTML and CSS", "ZIP based container format"],
    pros: ["Adapts to any screen size", "Supports rich multimedia content", "Open standard, widely supported", "Adjustable fonts and layout"],
    cons: ["Not supported natively by Kindle", "Complex layout control is difficult", "Requires digital reader software"],
  },
  {
    id: "mobi",
    title: "MOBI (Mobipocket)",
    subtitle: "The Kindle Format",
    Icon: BookOpen,
    color: "text-amber-600",
    accent: "bg-amber-50",
    video: mobi_video,
    alt: "The Mobi File is Dead: Amazon's File format for eBooks",
    description: [
      "MOBI was originally developed by Mobipocket SA and acquired by Amazon in 2005. It became the foundation for Amazon's proprietary Kindle formats (AZW, KF8). While Amazon has largely moved to newer formats, MOBI remains compatible with older Kindle devices.",
      "MOBI files are similar to EPUB in that they support reflowable text, but with Amazon specific features like DRM protection and Kindle optimized rendering. The format is being phased out in favor of newer standards, but millions of existing digital books still use it."
    ],
    features: ["Reflowable digital book format", "Kindle device compatibility", "Supports basic formatting and images", "Optional DRM support"],
    pros: ["Compatible with all Kindle devices", "Good compression for text heavy books", "Supports bookmarks and annotations"],
    cons: ["Amazon centric ecosystem", "Being phased out for newer formats", "Limited multimedia support", "Poor support outside Amazon"],
  },
  {
    id: "tex",
    title: "LaTeX (TEX)",
    subtitle: "Academic Typesetting Excellence",
    Icon: FileCode,
    color: "text-rose-600",
    accent: "bg-rose-50",
    video: tex_video,
    alt: "Why LaTeX",
    description: [
      "LaTeX is a high quality typesetting system designed for producing scientific and mathematical documents. Created by Leslie Lamport in 1984, it is built on Donald Knuth's TeX system and has become the de facto standard for academic publishing in mathematics, physics, computer science, and engineering.",
      "Unlike WYSIWYG editors, LaTeX uses markup language to define document structure and formatting. This separation of content and presentation produces beautifully typeset documents with perfect mathematical notation, consistent formatting, and professional quality output."
    ],
    features: ["Professional mathematical typesetting", "Markup based document creation", "Automatic bibliography and citations", "Superior equation rendering"],
    pros: ["Unmatched quality for scientific papers", "Perfect mathematical notation", "Handles complex documents effortlessly", "Version control friendly"],
    cons: ["Steep learning curve", "Requires LaTeX distribution installed", "Not WYSIWYG (what you see is what you get)", "Compilation required"],
  },
  {
    id: "pptx",
    title: "PowerPoint (PPTX)",
    subtitle: "Visual Presentation Power",
    Icon: FileJson,
    color: "text-cyan-600",
    accent: "bg-cyan-50",
    video: pptx_video,
    alt: "A Brief History of Microsoft PowerPoint",
    description: [
      "PowerPoint revolutionized how ideas are presented, making it easy to create slide based presentations with text, images, charts, and animations. The PPTX format, introduced in 2007, uses the same XML based structure as DOCX, making presentations more stable and easier to integrate with other systems.",
      "PPTX has become synonymous with business presentations, academic lectures, and conference talks. Its strength lies in combining visual design with structured information delivery, supporting everything from simple bullet points to complex animations and embedded multimedia."
    ],
    features: ["Slide based presentation structure", "Rich multimedia support", "Animations and transitions", "Master slides and templates"],
    pros: ["Industry standard for presentations", "Powerful design and layout tools", "Supports video and audio embedding", "Collaboration features"],
    cons: ["Can encourage poor presentation design", "Large file sizes with media", "Requires presentation software", "Over reliance on bullet points"],
  },
];