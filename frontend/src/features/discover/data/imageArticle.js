import { Image, Frame, Zap, PlaySquare, Aperture, Layers } from "lucide-react";

const cloudinaryBase = import.meta.env.VITE_CLOUDINARY_BASE;

const jpg_video = "https://www.youtube.com/watch?v=Kv1Hiv3ox8I";
const png_video = "https://www.youtube.com/watch?v=j-qWvyeLtyo";
const webp_video = "https://www.youtube.com/watch?v=8czf2lc1nXI&t=25s";
const gif_video = "https://www.youtube.com/watch?v=pzC40p-6Tc8";
const bmp_video = "https://www.youtube.com/watch?v=kpHFFFu9qeU";
const tiff_video = "https://www.youtube.com/watch?v=prm_GAXsWcI";
const ico_video = "https://www.youtube.com/watch?v=iCixfrMY5ME";
const svg_video = "https://www.youtube.com/watch?v=emFMHH2Bfvo";
const heic_video = "https://www.youtube.com/watch?v=eS4I4QJEOWU";
const avif_video = "https://www.youtube.com/watch?v=5eGN_94zbKo";
const psd_video = "https://www.youtube.com/watch?v=-WfqSJ4zwbo";
const raw_video = "https://www.youtube.com/watch?v=CZ2-4Zxj1B4";
const exr_video = "https://www.youtube.com/watch?v=NxzMAYckaV4";
const tga_video = "https://www.youtube.com/watch?v=KHSxOy9vAwI";

export const imageData = {
  title: "The Digital Canvas: A Guide to Image Formats",
  subtitle: "Understanding 23 image formats across 14 format families from JPG and PNG to modern WebP, HEIC, and professional RAW for web, photography, and design.",
  heroImage: `${cloudinaryBase}v1761573224/hero_zlkidf.jpg`
};

export const timelineEvents = [
  { year: "1987", title: "The Birth of GIF", description: "CompuServe introduces the Graphics Interchange Format with a 256 color limit." },
  { year: "1988", title: "TIFF for Professional Use", description: "Tagged Image File Format becomes the standard for high quality image storage." },
  { year: "1990", title: "Photoshop PSD Debuts", description: "Adobe Photoshop's native layered format revolutionizes digital image editing." },
  { year: "1992", title: "JPEG Standard Released", description: "The Joint Photographic Experts Group releases the format for photographic compression." },
  { year: "1996", title: "PNG Arrives", description: "The Portable Network Graphics format is developed as a lossless, patent free alternative to GIF." },
  { year: "2001", title: "SVG Becomes W3C Standard", description: "Scalable Vector Graphics offers resolution independent web graphics." },
  { year: "2003", title: "OpenEXR for HDR", description: "Industrial Light & Magic releases high dynamic range image format for visual effects." },
  { year: "2010", title: "Google Introduces WebP", description: "A modern, high efficiency format is launched to significantly improve web performance." },
  { year: "2017", title: "HEIF and HEIC Standard", description: "Apple adopts High Efficiency Image Format for iOS, offering superior compression." },
  { year: "2020", title: "AVIF Emerges", description: "AV1 Image File Format brings cutting edge compression to modern browsers." },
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
      "The JPEG format (Joint Photographic Experts Group) is the most widespread format for full color images. It was engineered specifically to handle the complex color gradients and subtle variations found in real world photographs.",
      "Its core technology uses lossy compression, which discards data that the human eye is least likely to notice. This allows photographers and web developers to drastically reduce file size, making it indispensable for blogs, online stores, and social media."
    ],
    features: ["Lossy compression", "16.7 million colors (24 bit)", "Adjustable quality and size ratio", "Ideal for complex scenes"],
    pros: ["Extremely small file sizes for photos", "Universally compatible with all browsers and software", "Excellent quality retention at 70% to 80% compression"],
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
    alt: "What is a PNG file? Photography PX",
    description: [
      "Portable Network Graphics (PNG) was created to be a superior, patent free alternative to GIF. Its primary strength lies in its lossless compression and its support for alpha channel transparency.",
      "PNG ensures that images with sharp lines, text, or geometric shapes remain pixel perfect. The 24 bit PNG variant, in particular, is the gold standard for logos, UI elements, and complex graphics that need to overlay dynamic backgrounds."
    ],
    features: ["Lossless compression", "Alpha Channel Transparency", "Supports 24 bit color", "Ideal for sharp graphics"],
    pros: ["Perfect detail retention (no artifacts)", "Smooth, variable transparency (opacity levels)", "Excellent for graphics, text, and icons"],
    cons: ["Significantly larger file size than JPG for photos", "Not efficient for full color photographic data", "Slows down web pages if used improperly"],
  },
  {
    id: "webp",
    title: "WebP",
    subtitle: "The Modern Performance Standard",
    Icon: Zap,
    color: "text-blue-500",
    accent: "bg-blue-50",
    video: webp_video,
    alt: "Understanding the WebP image format",
    description: [
      "Developed by Google, WebP is a next generation format designed explicitly for the web. It aims to achieve superior compression efficiency compared to both JPEG and PNG.",
      "WebP supports both lossy and lossless compression modes. Developers can replace JPGs with lossy WebP (saving 25% to 34% size) and PNGs with lossless WebP (saving around 26% size), making it the single best format for web performance today."
    ],
    features: ["Supports Lossy and Lossless modes", "Superior compression algorithms", "Supports transparency and animation", "Near universal browser support"],
    pros: ["Best file size efficiency across the board", "Single format can replace both JPG and PNG", "Faster load times and better SEO scores"],
    cons: ["Requires browser fallbacks for legacy support", "Slightly longer encode time during asset creation", "Editing tools are less widespread than for JPG and PNG"],
  },
  {
    id: "gif",
    title: "GIF",
    subtitle: "The Looping Animation Classic",
    Icon: PlaySquare,
    color: "text-purple-600",
    accent: "bg-purple-50",
    video: gif_video,
    alt: "GIF: Past and Now",
    description: [
      "The Graphics Interchange Format (GIF) is the oldest format here, dating back to 1987. While it supports lossless compression, its defining feature is its ability to store multiple image frames to create short, looping animations.",
      "GIF is severely limited by its 256 color palette (8 bit). This color constraint makes it a poor choice for photographs but perfect for simple, highly compressed animations like reaction GIFs and small web banners."
    ],
    features: ["Supports simple animations", "Lossless compression", "Limited 256 color palette", "Simple binary transparency"],
    pros: ["Animations are easy to embed and universally supported", "Good for small, low color icons and banners", "Highly compressible for simple images"],
    cons: ["Poor for photos due to color banding", "Animations have huge file sizes compared to video (MP4 and WebM)", "No support for variable (alpha) transparency"],
  },
  {
    id: "bmp",
    title: "BMP (Bitmap)",
    subtitle: "The Uncompressed Legacy Format",
    Icon: Image,
    color: "text-gray-600",
    accent: "bg-gray-50",
    video: bmp_video,
    alt: "How Bitmap File Format Works",
    description: [
      "BMP (Bitmap) is a raster graphics format developed by Microsoft for Windows. It stores images as a grid of pixels with minimal or no compression, resulting in very large file sizes but perfect quality retention.",
      "BMP was the default image format for early Windows applications and MS Paint. While largely obsolete for modern use due to its inefficiency, it remains useful for situations requiring simple, uncompressed image data or maximum compatibility with legacy Windows software."
    ],
    features: ["Uncompressed or minimal compression", "Simple raster structure", "Windows native format", "Supports 1 bit to 32 bit color"],
    pros: ["Simple structure, easy to parse", "No quality loss", "Universal Windows compatibility", "Fast to decode"],
    cons: ["Extremely large file sizes", "Inefficient for web or storage", "Limited features compared to modern formats", "Rarely used in modern workflows"],
  },
  {
    id: "tiff",
    title: "TIFF (Tagged Image File Format)",
    subtitle: "Professional Archival Quality",
    Icon: Layers,
    color: "text-indigo-700",
    accent: "bg-indigo-50",
    video: tiff_video,
    alt: "What is a TIFF?",
    description: [
      "TIFF is the gold standard for professional photography, print publishing, and archival storage. Developed by Aldus Corporation (now Adobe), it supports lossless compression, multiple layers, and high bit depths (16 bit per channel), making it ideal for preserving maximum image quality.",
      "TIFF files can be uncompressed or use lossless compression algorithms like LZW or ZIP. They support multiple pages, making them popular for scanned documents. While file sizes are large, TIFF's flexibility and quality make it indispensable for professional workflows."
    ],
    features: ["Lossless compression options", "Supports layers and multiple pages", "High bit depth (16 bit, 32 bit)", "Industry standard for print"],
    pros: ["Maximum quality preservation", "Excellent for professional photography", "Supports complex metadata", "Widely supported in professional software"],
    cons: ["Very large file sizes", "Impractical for web use", "Slower to process than smaller formats", "Overkill for casual photography"],
  },
  {
    id: "ico",
    title: "ICO (Icon)",
    subtitle: "Multi Resolution Icons",
    Icon: Frame,
    color: "text-yellow-600",
    accent: "bg-yellow-50",
    video: ico_video,
    alt: "Introduction to Icons",
    description: [
      "ICO is a specialized format designed specifically for icons in Windows. Its unique feature is the ability to store multiple image resolutions and color depths within a single file, allowing the operating system to select the most appropriate version for different contexts.",
      "Most commonly used for favicons (website icons) and application icons, ICO files typically contain versions at 16x16, 32x32, 48x48, and sometimes 256x256 pixels. Modern ICO files can even contain PNG compressed images for better quality at larger sizes."
    ],
    features: ["Multiple resolutions in one file", "Windows native icon format", "Supports transparency", "Can contain PNG data"],
    pros: ["Perfect for favicons and app icons", "Automatic size selection by OS", "Universal browser support for favicons", "Efficient for small graphics"],
    cons: ["Limited to small sizes", "Not suitable for general images", "Less efficient than modern formats for single images", "Editing requires specialized tools"],
  },
  {
    id: "svg",
    title: "SVG (Scalable Vector Graphics)",
    subtitle: "Infinite Scalability",
    Icon: Zap,
    color: "text-emerald-600",
    accent: "bg-emerald-50",
    video: svg_video,
    alt: "SVG Explained in 100 Seconds",
    description: [
      "SVG is fundamentally different from other image formats because it is vector based rather than raster. Instead of storing pixels, SVG uses XML to define shapes, paths, and colors mathematically. This means SVG images can scale infinitely without any quality loss.",
      "SVG is the format of choice for logos, icons, illustrations, and any graphic that needs to look sharp at any size. It is also interactive and animatable with CSS and JavaScript, making it incredibly powerful for modern web design and data visualization."
    ],
    features: ["Vector based (resolution independent)", "XML text format", "Scalable without quality loss", "Supports animation and interactivity"],
    pros: ["Perfect clarity at any size", "Small file sizes for simple graphics", "Editable with code or design tools", "SEO friendly (text based)", "CSS and JavaScript controllable"],
    cons: ["Not suitable for photographs", "Complex illustrations can have large file sizes", "Rendering can be slower than raster", "Requires browser or software support"],
  },
  {
    id: "heic",
    title: "HEIC / HEIF (High Efficiency Image Container)",
    subtitle: "Apple's Modern Standard",
    Icon: Aperture,
    color: "text-blue-600",
    accent: "bg-blue-100",
    video: heic_video,
    alt: "What Are HEIC Files?",
    description: [
      "HEIC (High Efficiency Image Container) is based on the HEIF standard and has been Apple's default photo format since iOS 11 (2017). It uses advanced HEVC (H.265) compression to achieve file sizes 50% smaller than JPEG while maintaining or improving image quality.",
      "HEIC supports modern features like 16 bit color depth, transparency, image sequences (burst photos), and multiple images in one file. While initially Apple exclusive, support has expanded to Windows 10, Android, and many professional applications."
    ],
    features: ["50% better compression than JPEG", "Supports 16 bit color and transparency", "Can store multiple images and sequences", "Based on HEVC video codec"],
    pros: ["Exceptional compression efficiency", "Superior quality at smaller sizes", "Supports advanced features", "Saves significant storage space"],
    cons: ["Limited compatibility outside Apple ecosystem", "Requires conversion for web use", "Not supported by all image editors", "Slower encoding and decoding"],
  },
  {
    id: "avif",
    title: "AVIF (AV1 Image File Format)",
    subtitle: "Next Generation Web Format",
    Icon: Zap,
    color: "text-red-600",
    accent: "bg-red-50",
    video: avif_video,
    alt: "Is AVIF the Future of Web Images?",
    description: [
      "AVIF is the newest image format gaining widespread adoption, based on the AV1 video codec developed by the Alliance for Open Media. It offers better compression than WebP and JPEG, with support for HDR, wide color gamut, and both lossy and lossless compression.",
      "Designed specifically for the web, AVIF delivers superior quality at smaller file sizes. Modern browsers (Chrome, Firefox, Edge, Safari) now support it, making AVIF the cutting edge choice for performance critical websites and next generation image delivery."
    ],
    features: ["Superior compression (beats WebP)", "HDR and wide color gamut support", "Both lossy and lossless modes", "Supports transparency and animation"],
    pros: ["Best compression ratio available", "Excellent quality retention", "Open and royalty free", "Growing browser support"],
    cons: ["Encoding is computationally intensive", "Slower to encode than JPEG and WebP", "Limited image editor support", "Still needs fallbacks for older browsers"],
  },
  {
    id: "psd",
    title: "PSD (Photoshop Document)",
    subtitle: "Professional Layer Based Editing",
    Icon: Layers,
    color: "text-sky-600",
    accent: "bg-sky-50",
    video: psd_video,
    alt: "What is a PSD file?",
    description: [
      "PSD is Adobe Photoshop's native file format, designed to preserve all editing information including layers, masks, adjustment layers, text, effects, and color profiles. It is the industry standard for professional photo editing and digital art creation.",
      "Unlike flattened image formats, PSD files maintain complete editability. Designers can return to a PSD file months later and adjust any element without starting over. This non destructive workflow makes PSD essential for professional design work, though files can become very large."
    ],
    features: ["Preserves layers and editing data", "Supports masks and adjustment layers", "Smart objects and filters", "Industry standard editing format"],
    pros: ["Complete non destructive editing", "Preserves all Photoshop features", "Industry wide compatibility", "Maximum editing flexibility"],
    cons: ["Very large file sizes", "Requires Photoshop or compatible software", "Proprietary format", "Not suitable for final delivery or web"],
  },
  {
    id: "raw",
    title: "RAW (Camera Raw Formats)",
    subtitle: "Unprocessed Sensor Data",
    Icon: Aperture,
    color: "text-amber-700",
    accent: "bg-amber-50",
    video: raw_video,
    alt: "Raw vs JPEG Explained: What Difference Does It Make",
    description: [
      "RAW is not a single format, but a category of formats (CR2, NEF, ARW, DNG, RAF, ORF, RW2, PEF) that store unprocessed data directly from a camera's sensor. Unlike JPEG, which applies in camera processing and compression, RAW files preserve every bit of information captured.",
      "Professional photographers prefer RAW because it offers maximum editing latitude: you can adjust exposure, white balance, and color with far more flexibility than processed formats. However, RAW files require specialized software and processing before they can be shared or displayed."
    ],
    features: ["Unprocessed sensor data", "Maximum dynamic range", "12 to 14 bit color depth", "Requires post processing"],
    pros: ["Maximum image quality and detail", "Extreme editing flexibility", "Can recover highlights and shadows", "No quality loss from processing"],
    cons: ["Huge file sizes (20 to 50 MB+)", "Requires RAW processing software", "Not directly viewable or shareable", "Slower workflow", "Format varies by camera brand"],
  },
  {
    id: "exr",
    title: "OpenEXR",
    subtitle: "High Dynamic Range for VFX",
    Icon: Layers,
    color: "text-violet-600",
    accent: "bg-violet-50",
    video: exr_video,
    alt: "Why I never render PNG",
    description: [
      "OpenEXR was developed by Industrial Light & Magic for visual effects and high dynamic range (HDR) imaging. It supports 16 bit and 32 bit floating point values per channel, allowing it to store an enormous range of brightness values far beyond standard images.",
      "Used extensively in film production, 3D rendering, and visual effects, EXR can store multiple layers, deep image data, and arbitrary channels in a single file. This makes it perfect for compositing workflows where maximum quality and flexibility are paramount."
    ],
    features: ["High dynamic range (HDR)", "16 and 32 bit floating point precision", "Multiple layers and channels", "Lossless and lossy compression"],
    pros: ["Maximum dynamic range", "Perfect for VFX and 3D rendering", "Supports deep compositing data", "Industry standard in film", "Handles extreme brightness ranges"],
    cons: ["Very large file sizes", "Requires specialized software", "Overkill for standard photography", "Slow to process", "Not displayable without tone mapping"],
  },
  {
    id: "tga",
    title: "TGA (Targa)",
    subtitle: "Legacy Gaming and Graphics",
    Icon: Frame,
    color: "text-rose-600",
    accent: "bg-rose-50",
    video: tga_video,
    alt: "What is TARGA",
    description: [
      "TGA (Truevision Advanced Raster Graphics Adapter) was developed in 1984 by Truevision for their graphics cards. It became popular in video game development and 3D graphics because of its simplicity, support for alpha channels, and lack of patent restrictions.",
      "While largely superseded by modern formats, TGA remains in use in game development and 3D modeling due to its straightforward structure and universal support in game engines. It supports RLE compression and up to 32 bit color with alpha channels."
    ],
    features: ["Simple raster format", "Supports alpha channel", "RLE compression option", "Unencumbered by patents"],
    pros: ["Universal support in game engines", "Simple, reliable structure", "Good for textures and sprites", "Supports transparency"],
    cons: ["Inefficient compression", "Large file sizes compared to modern formats", "Limited use outside gaming and 3D", "Being replaced by better alternatives"],
  },
];