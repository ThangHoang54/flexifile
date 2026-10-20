import { Music, Film, HardDrive, Headphones, Video, Disc } from "lucide-react";

const cloudinaryBase = import.meta.env.VITE_CLOUDINARY_BASE;

const mp3_video = "https://www.youtube.com/watch?v=iF_26I5sqfE";
const wav_video = "https://www.youtube.com/watch?v=5Lpx12aVGms";
const ogg_image = "https://www.free-codecs.com/guides/pictures/how-spotify-streams-ogg-vorbis.png";
const flac_video = "https://www.youtube.com/watch?v=aYM5yfi4VWg";
const acc_video = "https://www.youtube.com/watch?v=O_j-jjnXQiM";
const opus_video = "https://www.youtube.com/watch?v=5yqC-4XMqyQ";
const wma_image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDWHru98ESoaruN8AMFFnjrwHSM7u2qMesvQ&s";
const aiff_video = "https://www.youtube.com/watch?v=H2l-zA6-jJ8";
const wv_video = "https://www.youtube.com/watch?v=2RkxJ9uGjrw";

const mp4_video = "https://www.youtube.com/watch?v=Wa_VZISu6fc";
const avi_video = "https://www.youtube.com/watch?v=Ttrd2-FKc20";
const mov_image = "https://cdn.prod.website-files.com/60d04919d1bfb15197ff937e/66096020d67a00a8745800f6_uc.jpeg";
const mkv_video = "https://www.youtube.com/watch?v=ZPQmacDLvaQ";
const webm_video = "https://www.youtube.com/watch?v=pFK35DrsFY8";
const gif_video = "https://www.youtube.com/watch?v=qvXQSxs6xTE";
const flv_format = "https://www.anymp4.com/images/glossary/what-is-flv/what-is-flv.jpg";
const wmv_video = "https://www.youtube.com/watch?v=9s27fHAhQTs";
const ts_image = "https://cdn.prod.website-files.com/60d04919d1bfb15197ff937e/6763f15ce816a5c38e76065f_6763f12d1e60610d333348cf_image.webp";

export const mediaData = {
  title: "The Sound and Motion: A Guide to Media Formats",
  subtitle: "Understanding 19 audio and video formats from MP3 and MP4 to FLAC, WebM, and MKV for streaming, quality, and archival.",
  heroImage: `${cloudinaryBase}v1761573232/hero_qidjd8.jpg`
};

export const timelineEvents = [
  { year: "1987", title: "MPEG Group Forms", description: "The Moving Picture Experts Group begins work on standards for digital audio and video." },
  { year: "1988", title: "AIFF for Apple Audio", description: "Apple introduces Audio Interchange File Format as a high quality audio standard." },
  { year: "1992", title: "AVI is Introduced", description: "Microsoft launches Audio Video Interleave (AVI), one of the earliest container formats." },
  { year: "1993", title: "MP3 Audio Standardized", description: "The psychoacoustic model is released, leading to the highly efficient MP3 audio format." },
  { year: "1996", title: "QuickTime MOV Released", description: "Apple's multimedia container becomes standard for video editing workflows." },
  { year: "1998", title: "MPEG 4 Standard Begins", description: "Work starts on the MPEG 4 family, designed for low bandwidth video and complex multimedia." },
  { year: "2000", title: "FLAC Brings Lossless Audio", description: "Free Lossless Audio Codec offers perfect quality with 50% compression." },
  { year: "2002", title: "Matroska (MKV) Launched", description: "Open source container supports unlimited tracks and advanced features." },
  { year: "2003", title: "MP4 Becomes Dominant", description: "MP4 (MPEG 4 Part 14) emerges as the versatile, web optimized standard for video streaming." },
  { year: "2010", title: "WebM for the Open Web", description: "Google introduces WebM with VP8 and VP9 codecs for royalty free web video." },
  { year: "2012", title: "Opus Audio Codec", description: "Modern, low latency codec designed for real time communication and streaming." },
];

export const mainSections = [
  {
    id: "mp3",
    title: "MP3 (MPEG 1 Audio Layer III)",
    subtitle: "The Pioneer of Portable Audio",
    Icon: Music,
    color: "text-indigo-600",
    accent: "bg-indigo-50",
    video: mp3_video,
    alt: "The Wild Evolution of MP3s: From MP3 CDs to Pocket Players",
    description: [
      "MP3 is the quintessential digital audio format. It achieved massive success by using psychoacoustic compression, which removes sound frequencies the human ear is least likely to perceive, drastically reducing file size.",
      "While it is a lossy format, its efficiency made digital music portable and manageable for early internet speeds and digital players. Although newer formats like AAC or Ogg Vorbis offer better quality at the same bitrates, MP3 remains the most universally compatible audio file globally."
    ],
    features: ["Psychoacoustic Lossy Compression", "Variable Bitrate (VBR) support", "Minimal file size for music", "Universal compatibility"],
    pros: ["Smallest file sizes for audio storage", "Plays on virtually every device, old and new", "Ideal for podcasts and casual listening"],
    cons: ["Quality loss is permanent and noticeable at low bitrates (under 128 kbps)", "Less efficient than modern audio codecs (e.g., AAC, Opus)"],
  },
  {
    id: "wav",
    title: "WAV (Waveform Audio File Format)",
    subtitle: "Uncompressed Audio Standard",
    Icon: Headphones,
    color: "text-blue-700",
    accent: "bg-blue-50",
    video: wav_video,
    alt: "MP3 vs. WAV: The Battle of Audio Formats",
    description: [
      "WAV is Microsoft and IBM's standard for storing uncompressed PCM (Pulse Code Modulation) audio on PCs. It is the raw, unprocessed audio format that captures sound exactly as it was recorded, with no quality loss whatsoever.",
      "WAV files are the gold standard in professional audio production, music recording, and sound design. They serve as the master format before any compression is applied. However, their uncompressed nature means file sizes are enormous, roughly 10 MB per minute of stereo CD quality audio."
    ],
    features: ["Uncompressed PCM audio", "Professional recording standard", "Lossless quality", "Simple file structure"],
    pros: ["Perfect audio fidelity", "Industry standard for recording", "Widely supported in professional software", "No generation loss in editing"],
    cons: ["Extremely large file sizes", "Impractical for streaming or storage", "No built in compression", "Inefficient for distribution"],
  },
  {
    id: "ogg",
    title: "OGG Vorbis",
    subtitle: "Open Source Audio Compression",
    Icon: Music,
    color: "text-green-600",
    accent: "bg-green-50",
    image: ogg_image,
    alt: "OGG Vorbis format",
    description: [
      "OGG Vorbis is a completely open and patent free audio compression format developed by the Xiph.Org Foundation. It was designed to provide better sound quality than MP3 at equivalent bit rates while remaining free from licensing restrictions.",
      "OGG has been widely adopted in video games (Unreal Engine, Unity), streaming platforms, and open source software. Its superior efficiency and lack of patent concerns make it an attractive alternative to proprietary formats, though it lacks the universal device support of MP3."
    ],
    features: ["Open and royalty free", "Better quality than MP3 at same bitrate", "Variable bitrate encoding", "Supports metadata and album art"],
    pros: ["Superior audio quality vs MP3", "No licensing costs", "Excellent for gaming and streaming", "Smaller files than MP3 at equivalent quality"],
    cons: ["Less universal device support", "Not as widely recognized by casual users", "Some hardware players do not support it"],
  },
  {
    id: "flac",
    title: "FLAC (Free Lossless Audio Codec)",
    subtitle: "Audiophile Grade Compression",
    Icon: Disc,
    color: "text-emerald-600",
    accent: "bg-emerald-50",
    video: flac_video,
    alt: "FLAC format",
    description: [
      "FLAC revolutionized high quality audio by offering lossless compression, preserving perfect audio fidelity while reducing file sizes by 30% to 50%. Unlike lossy formats (MP3, AAC), FLAC is bit for bit identical to the original when decompressed.",
      "FLAC has become the format of choice for audiophiles, music archivists, and high fidelity streaming services. It balances perfect sound reproduction with reasonable file sizes, making it ideal for music collections where quality cannot be compromised."
    ],
    features: ["Lossless compression (50% size reduction)", "Perfect audio reproduction", "Open and royalty free", "Supports high resolution audio"],
    pros: ["Bit perfect audio quality", "Significant space savings vs WAV", "Growing device and software support", "Ideal for archival"],
    cons: ["Larger files than lossy formats", "Requires more processing power", "Not supported by all portable devices", "Overkill for casual listening"],
  },
  {
    id: "aac",
    title: "AAC & M4A (Advanced Audio Coding)",
    subtitle: "Modern Streaming Standard",
    Icon: Music,
    color: "text-purple-600",
    accent: "bg-purple-50",
    video: acc_video,
    alt: "LOSSLESS AUDIO Explained! AAC and Lossless",
    description: [
      "AAC is the successor to MP3, designed to provide better sound quality at the same or lower bit rates. It is the default format for Apple's iTunes, YouTube, streaming services, and is part of the MPEG 4 standard. M4A is simply the AAC audio in an MP4 container.",
      "AAC achieves superior compression through more efficient encoding algorithms. It is particularly effective at lower bit rates, making it ideal for streaming where bandwidth is limited. Its adoption by major platforms ensures excellent compatibility across modern devices."
    ],
    features: ["Better quality than MP3 at same bitrate", "Streaming optimized", "Apple ecosystem standard", "Efficient low bitrate performance"],
    pros: ["Superior audio quality vs MP3", "Smaller file sizes for equivalent quality", "Excellent streaming efficiency", "Wide modern device support"],
    cons: ["Proprietary (requires licensing)", "Less universal than MP3", "Not supported by older devices", "Cannot match lossless quality"],
  },
  {
    id: "opus",
    title: "Opus",
    subtitle: "Low Latency Communication Codec",
    Icon: Headphones,
    color: "text-cyan-600",
    accent: "bg-cyan-50",
    video: opus_video,
    alt: "Why Higher Bitrate Does Not Always Mean Better Quality",
    description: [
      "Opus is a cutting edge audio codec designed for real time applications like VoIP, video conferencing, and live streaming. It combines the best of two previous codecs (SILK for speech, CELT for music) into a single, highly versatile format.",
      "Opus delivers exceptional quality at both low bitrates (for voice calls) and high bitrates (for music), with extremely low latency. It is the mandatory codec for WebRTC and is used by Discord, WhatsApp, and YouTube for live streaming. Its flexibility and performance make it the future of real time audio."
    ],
    features: ["Ultra low latency (5 to 66.5 ms)", "Scalable from 6 kbps to 510 kbps", "Optimized for speech and music", "Open and royalty free"],
    pros: ["Best in class for real time communication", "Excellent quality at all bitrates", "Minimal delay for live applications", "Future proof open standard"],
    cons: ["Not suitable for offline music libraries", "Less device support than established formats", "Requires modern software and browsers"],
  },
  {
    id: "wma",
    title: "WMA (Windows Media Audio)",
    subtitle: "Microsoft's Proprietary Audio",
    Icon: Music,
    color: "text-blue-500",
    accent: "bg-blue-50",
    image: wma_image,
    alt: "WMA format",
    description: [
      "WMA is Microsoft's proprietary audio format, developed as a competitor to MP3 and AAC. It was designed to offer better compression and quality, particularly at lower bitrates, and includes robust DRM (Digital Rights Management) capabilities.",
      "WMA was popular in the early 2000s, especially for Windows Media Player and early MP3 players. However, its proprietary nature and licensing requirements limited adoption. Today, it has largely been superseded by AAC and Opus, though it remains supported on Windows systems."
    ],
    features: ["Microsoft proprietary format", "DRM support", "Good low bitrate performance", "Variable and lossless modes available"],
    pros: ["Native Windows support", "Good compression efficiency", "DRM capabilities for content protection", "Lossless variant available (WMA Lossless)"],
    cons: ["Proprietary and requires licensing", "Limited support outside Windows", "Declining relevance", "Better alternatives exist (AAC, Opus)"],
  },
  {
    id: "aiff",
    title: "AIFF (Audio Interchange File Format)",
    subtitle: "Apple's Uncompressed Standard",
    Icon: Disc,
    color: "text-gray-700",
    accent: "bg-gray-100",
    video: aiff_video,
    alt: "What is AIFF: Is AIFF Better Than MP3",
    description: [
      "AIFF is Apple's equivalent to Microsoft's WAV format, an uncompressed audio format that stores raw PCM data. Developed in 1988, it became the standard for professional audio work on Mac systems and remains widely used in music production.",
      "AIFF is functionally identical to WAV in terms of audio quality and file size. The primary difference is in metadata handling and compatibility: AIFF is preferred on Mac systems while WAV dominates on Windows. Both formats serve as master quality sources in professional audio workflows."
    ],
    features: ["Uncompressed PCM audio", "Apple and Mac standard", "Professional quality", "Supports metadata"],
    pros: ["Perfect audio fidelity", "Industry standard on Mac", "Wide support in professional audio software", "Reliable for archival"],
    cons: ["Enormous file sizes (same as WAV)", "Impractical for consumer use", "No compression benefits", "Cross platform compatibility can vary"],
  },
  {
    id: "wv",
    title: "WavPack (WV)",
    subtitle: "Hybrid Lossless Compression",
    Icon: Headphones,
    color: "text-teal-600",
    accent: "bg-teal-50",
    video: wv_video,
    alt: "How to Make a WAV File Smaller (WavPack)",
    description: [
      "WavPack is a unique audio compression format that supports both lossless and lossy compression modes, as well as a hybrid mode that combines both. In hybrid mode, it creates a lossy file for immediate playback and a correction file that can restore perfect quality.",
      "This flexibility makes WavPack ideal for archival purposes: you can keep the lossless files for master storage while using the lossy versions for everyday listening. Despite its advantages, WavPack remains relatively niche compared to FLAC for lossless audio."
    ],
    features: ["Lossless and lossy modes", "Hybrid lossy + correction file", "Similar compression to FLAC", "Open source and free"],
    pros: ["Flexible compression options", "Excellent for archival with space constraints", "Fast compression and decompression", "High resolution audio support"],
    cons: ["Less popular than FLAC", "Limited device support", "More complex than single mode formats", "Smaller community and ecosystem"],
  },
  {
    id: "mp4",
    title: "MP4 (MPEG 4 Part 14)",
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
    id: "avi",
    title: "AVI (Audio Video Interleave)",
    subtitle: "The Classic High Quality Archive",
    Icon: HardDrive,
    color: "text-gray-700",
    accent: "bg-gray-100",
    video: avi_video,
    alt: "Video formats explained",
    description: [
      "Developed by Microsoft in 1992, AVI is one of the oldest container formats. Its primary characteristic is simplicity: it interleaves audio and video streams together without the complex structure of modern formats like MP4 or MKV.",
      "AVI is often associated with very large files because it frequently uses less compressed or uncompressed codecs (like Motion JPEG or uncompressed video). This makes it unsuitable for web streaming but popular for high quality archival and raw video editing where fidelity is paramount."
    ],
    features: ["Simple, robust container structure", "Supports uncompressed video streams", "Excellent compatibility with Windows based systems", "No native support for modern features (like chapter markers)"],
    pros: ["Can preserve high fidelity video (archival quality)", "Simple structure makes it less prone to corruption", "Widely supported by professional editing software"],
    cons: ["Massive file sizes (poor for storage and web)", "Poor streaming performance", "Limited support for modern codecs and interactivity features"],
  },
  {
    id: "mov",
    title: "MOV (QuickTime)",
    subtitle: "Professional Editing Standard",
    Icon: Video,
    color: "text-indigo-600",
    accent: "bg-indigo-50",
    image: mov_image,
    alt: "MOV QuickTime format",
    description: [
      "MOV is Apple's QuickTime multimedia container format, developed in 1991. It became the de facto standard for professional video editing, particularly on Mac systems. MOV shares many similarities with MP4; in fact, MP4 was based on the QuickTime format.",
      "MOV excels in professional workflows due to its support for multiple tracks, high quality codecs (ProRes, Animation), and excellent integration with editing software like Final Cut Pro and Adobe Premiere. While less common for web delivery, it remains essential in production environments."
    ],
    features: ["Professional editing container", "Supports high quality codecs (ProRes)", "Multiple audio and video tracks", "Excellent metadata support"],
    pros: ["Industry standard for video editing", "Superior quality preservation", "Excellent Mac integration", "Supports advanced features"],
    cons: ["Larger file sizes than MP4", "Less web optimized", "Requires QuickTime or compatible software", "Not ideal for streaming"],
  },
  {
    id: "mkv",
    title: "MKV (Matroska)",
    subtitle: "The Feature Rich Open Container",
    Icon: Video,
    color: "text-purple-700",
    accent: "bg-purple-50",
    video: mkv_video,
    alt: "What is MKV and why MakeMKV Is the Best to Save Your DVDs",
    description: [
      "Matroska (MKV) is an open source, royalty free container format designed to serve as a universal format for storing multimedia content. It can hold an unlimited number of video, audio, subtitle tracks, and metadata in a single file, making it incredibly versatile.",
      "MKV is the format of choice for high quality video archiving, particularly for movies with multiple language tracks, subtitles, and chapter markers. While not as web friendly as MP4, its flexibility and feature set make it popular among enthusiasts and for local media libraries."
    ],
    features: ["Open source and royalty free", "Unlimited audio, video, and subtitle tracks", "Chapter markers and menus", "Error recovery and streaming support"],
    pros: ["Most flexible container format", "Excellent for archiving with multiple tracks", "Supports virtually any codec", "No licensing restrictions"],
    cons: ["Limited native device support", "Not optimized for web streaming", "Larger overhead than MP4", "Requires media players with MKV support"],
  },
  {
    id: "webm",
    title: "WebM",
    subtitle: "Open Web Video Standard",
    Icon: Film,
    color: "text-green-600",
    accent: "bg-green-50",
    video: webm_video,
    alt: "Google I/O 2013: Demystifying Video Encoding with WebM and VP8",
    description: [
      "WebM is an open, royalty free media container format developed by Google specifically for the web. It is designed to work with HTML5 video and uses the VP8 and VP9 video codecs and Vorbis and Opus audio codecs, all patent free.",
      "WebM was created to provide a completely open alternative to proprietary formats like MP4 with H.264. Modern browsers universally support WebM, making it ideal for web video where licensing costs are a concern. YouTube uses WebM extensively for its video delivery."
    ],
    features: ["Open and royalty free", "Optimized for HTML5 video", "VP9 codec for excellent compression", "Universal browser support"],
    pros: ["No licensing costs", "Excellent web streaming performance", "VP9 rivals H.265 efficiency", "Native browser support"],
    cons: ["Limited device support outside browsers", "Encoding can be slower than H.264", "Less widespread than MP4", "Not ideal for offline playback"],
  },
  {
    id: "gif-video",
    title: "Animated GIF (Video)",
    subtitle: "The Meme Format",
    Icon: Film,
    color: "text-pink-600",
    accent: "bg-pink-50",
    video: gif_video,
    alt: "The Image Format That Changed The Internet",
    description: [
      "While technically an image format, animated GIFs function as short, looping video clips. They have become ubiquitous in internet culture for reactions, memes, and short demonstrations. GIFs require no special player and play automatically in browsers and messaging apps.",
      "However, GIFs are extremely inefficient for video: a 5 second GIF can be 10x to 50x larger than an equivalent MP4 video. Modern platforms often convert uploaded GIFs to MP4 or WebM behind the scenes while maintaining the looping behavior."
    ],
    features: ["Simple looping animation", "No audio support", "Universal compatibility", "Plays automatically in browsers"],
    pros: ["Works everywhere without special player", "Perfect for short, silent clips", "Ideal for reactions and memes", "No play button needed"],
    cons: ["Extremely large file sizes", "Limited to 256 colors", "No audio support", "Much less efficient than modern video formats"],
  },
  {
    id: "flv",
    title: "FLV (Flash Video)",
    subtitle: "Legacy Web Streaming",
    Icon: Video,
    color: "text-orange-600",
    accent: "bg-orange-50",
    image: flv_format,
    alt: "FLV Flash",
    description: [
      "FLV was the dominant format for web video in the 2000s, popularized by YouTube, Vimeo, and countless video sharing sites. It was designed to stream efficiently over the internet using Adobe Flash Player, which was ubiquitous before HTML5 video.",
      "With the retirement of Flash Player in 2020, FLV has become largely obsolete. Modern browsers no longer support it natively, and all major platforms have migrated to MP4 and WebM. FLV files are now primarily encountered in video archives and legacy content."
    ],
    features: ["Designed for Flash Player streaming", "Good compression for its era", "Simple container structure", "Progressive download support"],
    pros: ["Was efficient for early internet speeds", "Small file sizes for its time", "Simple format"],
    cons: ["Completely obsolete (Flash is retired)", "No modern browser support", "Security vulnerabilities", "Superseded by MP4 and WebM"],
  },
  {
    id: "wmv",
    title: "WMV (Windows Media Video)",
    subtitle: "Microsoft's Video Format",
    Icon: Video,
    color: "text-blue-600",
    accent: "bg-blue-100",
    video: wmv_video,
    alt: "What is a WMV File?",
    description: [
      "WMV is Microsoft's proprietary video format, developed as part of the Windows Media framework. It was designed to compete with other streaming formats and offered good compression with built in DRM support for content protection.",
      "WMV was widely used in the 2000s, particularly for video downloads and streaming on Windows systems. However, its proprietary nature and the rise of open standards like MP4 and WebM have made it largely obsolete. It is now primarily encountered in legacy content and Windows environments."
    ],
    features: ["Microsoft proprietary format", "DRM content protection", "Good compression efficiency", "Streaming optimized"],
    pros: ["Native Windows support", "Integrated DRM capabilities", "Good quality at lower bitrates", "Streaming features"],
    cons: ["Proprietary and licensing required", "Limited cross platform support", "Declining relevance", "Modern alternatives are better (MP4, WebM)"],
  },
  {
    id: "transport-stream",
    title: "M2TS & TS (Transport Stream)",
    subtitle: "Broadcast and Blu ray Standard",
    Icon: Disc,
    color: "text-violet-600",
    accent: "bg-violet-50",
    image: ts_image,
    alt: "Transport Stream format",
    description: [
      "M2TS (MPEG 2 Transport Stream) and TS are container formats used for transmitting and storing video in broadcast television and on Blu ray discs. They are designed for environments where data loss or corruption may occur, with built in error correction.",
      "M2TS specifically refers to Blu ray disc video, while TS is used for broadcast and streaming. These formats can contain multiple programs (channels) in a single stream, making them ideal for broadcast multiplexing. For consumer use, content is typically converted to MP4 or MKV for better compatibility."
    ],
    features: ["Broadcast and Blu ray standard", "Error correction and recovery", "Multiple program streams", "High bitrate support"],
    pros: ["Excellent for broadcast television", "Blu ray disc standard", "Robust error handling", "Supports high quality video"],
    cons: ["Large file sizes", "Not suitable for web streaming", "Limited device playback support", "Overkill for consumer use", "Should be converted for general playback"],
  },
];