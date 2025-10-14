import hero from "../assets/article/media/hero.jpg";
import { Music, Film, HardDrive } from "lucide-react";

const mp3_video = "https://www.youtube.com/watch?v=pSJi5YuK3gQ";
const mp4_video = "https://www.youtube.com/watch?v=Wa_VZISu6fc";
const avi_video = "https://www.youtube.com/watch?v=Ttrd2-FKc20";

export const mediaData = {
  title: "The Sound and Motion: A Guide to Media Formats",
  subtitle: "Understanding MP3, MP4, and AVI for compression, quality, and streaming efficiency.",
  heroImage: hero
};

export const timelineEvents = [
  { year: "1987", title: "MPEG Group Forms", description: "The Moving Picture Experts Group begins work on standards for digital audio and video." },
  { year: "1992", title: "AVI is Introduced", description: "Microsoft launches Audio Video Interleave (AVI), one of the earliest container formats." },
  { year: "1993", title: "MPEG-1 (MP3) Standardized", description: "The psychoacoustic model is released, leading to the highly efficient MP3 audio format." },
  { year: "1998", title: "MPEG-4 Standard Begins", description: "Work starts on the MPEG-4 family, designed for low-bandwidth video and complex multimedia." },
  { year: "2003", title: "MP4 Becomes Dominant", description: "MP4 (MPEG-4 Part 14) emerges as the versatile, web-optimized standard for video streaming." },
];

export const mainSections = [
  {
    id: "mp4",
    title: "MP4 (MPEG-4 Part 14)",
    subtitle: "The Universal Streaming Champion",
    Icon: Film,
    color: "text-red-600",
    accent: "bg-red-50",
    video: mp4_video, 
    alt: "History of Video Editing",
    description: [
      "MP4 is arguably the most successful and dominant video format today. Crucially, MP4 is a container format, meaning it holds video streams (usually H.264/AVC or H.265/HEVC) and audio streams (usually AAC), along with metadata and subtitles.",
      "Its key strength is its high compression rate coupled with excellent quality retention. It is optimized for web streaming due to its ability to be played while still downloading (progressive download) and its widespread compatibility across mobile and desktop devices."
    ],
    features: ["Highly efficient compression", "Universal compatibility and streaming support", "Supports multiple tracks (video, audio, subtitles)", "Container, not a codec"],
    pros: ["Smallest file size for comparable quality", "Default format for YouTube, Netflix, etc.", "Excellent mobile device support"],
    cons: ["Lossy compression permanently discards data", "Requires royalty payments for some advanced codecs (though H.264 is common)"],
  },
  {
    id: "mp3",
    title: "MP3 (MPEG-1 Audio Layer III)",
    subtitle: "The Pioneer of Portable Audio",
    Icon: Music,
    color: "text-indigo-600",
    accent: "bg-indigo-50",
    video: mp3_video, 
    alt: "The strange story of the MP3 player",
    description: [
      "MP3 is the quintessential digital audio format. It achieved massive success by using psychoacoustic compression, which removes sound frequencies the human ear is least likely to perceive, drastically reducing file size.",
      "While it is a lossy format, its efficiency made digital music portable and manageable for early internet speeds and digital players. Although newer formats like AAC or Ogg Vorbis offer better quality at the same bitrates, MP3 remains the most universally compatible audio file globally."
    ],
    features: ["Psychoacoustic Lossy Compression", "Variable Bitrate (VBR) support", "Minimal file size for music", "Universal compatibility"],
    pros: ["Smallest file sizes for audio storage", "Plays on virtually every device, old and new", "Ideal for podcasts and casual listening"],
    cons: ["Quality loss is permanent and noticeable at low bitrates (< 128 kbps)", "Less efficient than modern audio codecs (e.g., AAC, Opus)"],
  },
  {
    id: "avi",
    title: "AVI (Audio Video Interleave)",
    subtitle: "The Old-School, High-Quality Archive",
    Icon: HardDrive,
    color: "text-gray-700",
    accent: "bg-gray-100",
    video: avi_video, 
    alt: "Video formats explained",
    description: [
      "Developed by Microsoft in 1992, AVI is one of the oldest container formats. Its primary characteristic is simplicity: it interleaves audio and video streams together without the complex structure of modern formats like MP4 or MKV.",
      "AVI is often associated with very large files because it frequently uses less-compressed or uncompressed codecs (like Motion JPEG or uncompressed video). This makes it unsuitable for web streaming but popular for high-quality archival and raw video editing where fidelity is paramount."
    ],
    features: ["Simple, robust container structure", "Supports uncompressed video streams", "Excellent compatibility with Windows-based systems", "No native support for modern features (like chapter markers)"],
    pros: ["Can preserve high-fidelity video (archival quality)", "Simple structure makes it less prone to corruption", "Widely supported by professional editing software"],
    cons: ["Massive file sizes (poor for storage/web)", "Poor streaming performance", "Limited support for modern codecs and interactivity features"],
  }
];