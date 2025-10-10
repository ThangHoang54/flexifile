import hero from "../assets/article/document/hero.jpg";
import { FileText, Type, FileJson, FileBadge } from "lucide-react";

const txt_video = "https://www.youtube.com/watch?v=Lq9KXnU4_yE";
const docx_video = "https://www.youtube.com/watch?v=pQrcYmESXlo";
const md_video = "https://www.youtube.com/watch?v=f49LJV1i-_w";
const pdf_video = "https://www.youtube.com/watch?v=J5PKmZvfaVE";

export const documentData = {
  title: "The Evolution of Digital Documents",
  subtitle: "From raw text to interactive pages, a journey through the formats that define how we read and write.",
  heroImage: hero,
};

export const timelineEvents = [
  
  { year: "1960s", title: "The Birth of Plain Text (TXT)", description: "The foundation is laid with character encoding standards like ASCII." },
  { year: "1983", title: "Microsoft Word Arrives", description: "WYSIWYG editing brings rich text formatting to the masses." },
  { year: "1993", title: "Adobe Introduces PDF", description: "A universal standard for fixed-layout documents is born." },
  { year: "2004", title: "Markdown is Created", description: "John Gruber releases a simple, web-first writing syntax." },
  { year: "2007", title: "The .DOCX Era Begins", description: "Microsoft shifts to an open, XML-based format, improving compatibility." },
];

export const mainSections = [
  {
    id: "txt",
    title: "Plain Text",
    subtitle: "The Humble Foundation",
    Icon: FileText,
    color: "text-slate-500",
    accent: "bg-slate-100",
    video: txt_video,
    alt: "Binary vs Text file serialization",
    description: [
      "The TXT file is the bedrock of digital text. Containing only raw characters based on standards like ASCII or UTF-8, it has no hidden formatting. This simplicity is its greatest strength, ensuring universal compatibility across every device and operating system imaginable.",
      "Born in the era of mainframes, its primary use was for source code, configuration files, and simple notes. It remains indispensable for developers and system administrators today."
    ],
    features: ["Universal compatibility", "Minimal file size", "Human-readable", "No vendor lock-in"],
    pros: ["Opens on any device", "Extremely lightweight", "Perfect for code and data"],
    cons: ["No text formatting (bold, italics)", "Cannot embed images or media", "Visually unappealing for documents"],
  },
  {
    id: "markdown",
    title: "Markdown",
    subtitle: "Simplicity Meets Structure",
    Icon: Type,
    color: "text-indigo-500",
    accent: "bg-indigo-50",
    video: md_video,
    alt: "What is Markdown?",
    description: [
        "Created in 2004 by John Gruber, Markdown was designed to be as easy-to-read and easy-to-write as possible. It provides a simple syntax to add formatting elements to plain text documents, which can then be converted into structurally valid HTML.",
        "It quickly became the standard for writing on the web, used for everything from README files on GitHub to blog posts and technical documentation. It strikes the perfect balance between the simplicity of TXT and the structure of HTML."
    ],
    features: ["Intuitive, readable syntax", "Converts directly to HTML", "Platform agnostic", "Supports code blocks and links"],
    pros: ["Easy to learn and write", "Clean, clutter-free source", "Version-control friendly (Git)"],
    cons: ["Not standardized (flavors exist)", "Limited formatting options", "Not suitable for complex print layouts"],
  },
  {
    id: "word",
    title: "Microsoft Word",
    subtitle: "The Office Revolution",
    Icon: FileJson,
    color: "text-blue-600",
    accent: "bg-blue-50",
    video: docx_video,
    alt: "Evolution of Word Processing 9 BC - 2020",
    description: [
        "Microsoft Word brought the power of desktop publishing to everyone. Its 'What You See Is What You Get' (WYSIWYG) editor allowed users to create visually complex documents with different fonts, colors, tables, and embedded images without writing a single line of code.",
        "The shift from the binary .doc to the XML-based .docx format in 2007 made it more robust, secure, and interoperable. It remains the undisputed king of office documents, reports, and academic papers."
    ],
    features: ["Rich WYSIWYG editor", "Advanced styling and layout tools", "Collaboration and commenting features", "Template support"],
    pros: ["Extremely powerful and feature-rich", "Industry standard for business", "Easy for non-technical users"],
    cons: ["Proprietary format", "Files can be large and fragile", "Inconsistent rendering across versions"],
  },
  {
    id: "pdf",
    title: "Portable Document Format",
    subtitle: "Perfection in Presentation",
    Icon: FileBadge,
    color: "text-red-500",
    accent: "bg-red-50",
    video: pdf_video,
    alt: "The Story of PDF - Beyond Camelot",
    description: [
        "Invented by Adobe, the PDF was created to solve a simple problem: ensuring a document looks exactly the same everywhere, regardless of the software, hardware, or operating system used to view it. It's a digital snapshot of a document, preserving fonts, images, and layout with pixel-perfect precision.",
        "Now an open standard, PDF is the final destination for most documents. It's the format of choice for contracts, invoices, e-books, and forms, valued for its reliability, security, and universal consistency."
    ],
    features: ["Fixed, consistent layout", "Embeds fonts, images, and media", "Security features (passwords, signatures)", "Interactive form fields"],
    pros: ["Looks identical everywhere", "Highly secure and read-only", "Compressible file size"],
    cons: ["Difficult to edit", "Can be inaccessible to screen readers", "Not ideal for responsive web viewing"],
  }
];