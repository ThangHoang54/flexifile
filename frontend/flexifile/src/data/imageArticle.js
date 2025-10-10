import hero from "../assets/article/img/hero.jpg";
import { Image, Frame, Zap, PlaySquare } from "lucide-react";

const jpg_video = "https://www.youtube.com/watch?v=Kv1Hiv3ox8I";
const png_video = "https://www.youtube.com/watch?v=j-qWvyeLtyo";
const webp_video = "https://www.youtube.com/watch?v=8czf2lc1nXI&t=25s";
const gif_video = "https://www.youtube.com/watch?v=pzC40p-6Tc8";

export const imageData = {
  title: "The Digital Canvas: A Guide to Image Formats",
  subtitle: "Understanding JPG, PNG, WebP, and GIF for speed, quality, and the modern web.",
  heroImage: hero
};

export const timelineEvents = [
  { year: "1987", title: "The Birth of GIF", description: "CompuServe introduces the Graphics Interchange Format with a 256-color limit." },
  { year: "1992", title: "JPEG Standard Released", description: "The Joint Photographic Experts Group releases the format for photographic compression." },
  { year: "1996", title: "PNG Arrives", description: "The Portable Network Graphics format is developed as a lossless, patent-free alternative to GIF." },
  { year: "2010", title: "Google Introduces WebP", description: "A modern, high-efficiency format is launched to significantly improve web performance." },
  { year: "2022+", title: "Browser Adoption Surge", description: "WebP achieves near-universal support, becoming the modern web standard." },
];

export const mainSections = [
  {
    id: "jpg",
    title: "JPEG / JPG",
    subtitle: "The Photographic Workhorse",
    Icon: Image,
    color: "text-orange-500",
    accent: "bg-orange-50",
    video: jpg_video, 
    alt: "JPEG in depth",
    description: [
      "The JPEG format (Joint Photographic Experts Group) is the most widespread format for full-color images. It was engineered specifically to handle the complex color gradients and subtle variations found in real-world photographs.",
      "Its core technology uses lossy compression, which discards data that the human eye is least likely to notice. This allows photographers and web developers to drastically reduce file size, making it indispensable for blogs, e-commerce, and social media."
    ],
    features: ["Lossy compression", "16.7 million colors (24-bit)", "Adjustable quality/size ratio", "Ideal for complex scenes"],
    pros: ["Extremely small file sizes for photos", "Universally compatible with all browsers/software", "Excellent quality retention at 70-80% compression"],
    cons: ["Quality degrades with repeated saving", "Compression artifacts ('blockiness') visible at low quality", "Does not support transparency"],
  },
  {
    id: "png",
    title: "PNG",
    subtitle: "Detail, Depth, and Transparency",
    Icon: Frame,
    color: "text-green-600",
    accent: "bg-green-50",
    video: png_video, 
    alt: "What is a PNG file? - Photography PX",
    description: [
      "Portable Network Graphics (PNG) was created to be a superior, patent-free alternative to GIF. Its primary strength lies in its lossless compression and its support for alpha channel transparency.",
      "PNG ensures that images with sharp lines, text, or geometric shapes remain pixel-perfect. The PNG-24 variant, in particular, is the gold standard for logos, UI elements, and complex graphics that need to overlay dynamic backgrounds."
    ],
    features: ["Lossless compression", "Alpha Channel Transparency", "Supports 24-bit color (PNG-24)", "Ideal for vector-like graphics"],
    pros: ["Perfect detail retention (no artifacts)", "Smooth, variable transparency (opacity levels)", "Excellent for graphics, text, and icons"],
    cons: ["Significantly larger file size than JPG for photos", "Not efficient for full-color photographic data", "Slows down web pages if used improperly"],
  },
  {
    id: "webp",
    title: "WebP",
    subtitle: "The Modern Performance Standard",
    Icon: Zap,
    color: "text-blue-500",
    accent: "bg-blue-50",
    video: webp_video, 
    alt: "The most hated image format",
    description: [
      "Developed by Google, WebP is a next-generation format designed explicitly for the web. It aims to achieve superior compression efficiency compared to both JPEG and PNG.",
      "WebP supports both lossy and lossless compression modes. Developers can replace JPGs with lossy WebP (saving 25-34% size) and PNGs with lossless WebP (saving ~26% size), making it the single best format for web performance today."
    ],
    features: ["Supports Lossy and Lossless modes", "Superior compression algorithms", "Supports transparency and animation", "Near-universal browser support"],
    pros: ["Best file size efficiency across the board", "Single format can replace both JPG and PNG", "Faster load times and better SEO scores"],
    cons: ["Requires browser fallbacks for legacy support", "Slightly longer encode time during asset creation", "Editing tools are less widespread than for JPG/PNG"],
  },
  {
    id: "gif",
    title: "GIF",
    subtitle: "The Looping Animation Classic",
    Icon: PlaySquare,
    color: "text-purple-600",
    accent: "bg-purple-50",
    video: gif_video, 
    alt: "GIF - Past and Now",
    description: [
      "The Graphics Interchange Format (GIF) is the oldest format here, dating back to 1987. While it supports lossless compression, its defining feature is its ability to store multiple image frames to create short, looping animations.",
      "GIF is severely limited by its 256-color palette (8-bit). This color constraint makes it a poor choice for photographs but perfect for simple, highly compressed animations like reaction GIFs and small web banners."
    ],
    features: ["Supports simple animations", "Lossless compression", "Limited 256-color palette", "Simple binary transparency"],
    pros: ["Animations are easy to embed and universally supported", "Good for small, low-color icons/banners", "Highly compressible for simple images"],
    cons: ["Terrible for photos due to color banding", "Animations have huge file sizes compared to video (MP4/WebM)", "No support for variable (alpha) transparency"],
  }
];