/**
 * Canonical SEO route catalog shared by the React app (runtime metadata + JSON-LD)
 * and the build-time sitemap generator (scripts/generate-sitemap.mjs).
 *
 * Only conversion pairs and categories actually supported by FlexiFile are listed here.
 */

export const STATIC_ROUTES_SEO = {
  '/': {
    path: '/',
    title: 'FlexiFile - Free Online File Converter',
    description:
      'Convert documents, images, audio, video, archives, and structured data online with FlexiFile across 73 supported formats. Free, watermark-free, and auto-deleted in 30 minutes.',
    changefreq: 'weekly',
    priority: '1.0',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/convert': {
    path: '/convert',
    title: 'Online File Converter - 73 Formats Supported | FlexiFile',
    description:
      'Upload and convert documents, images, audio, video, archives, and data files directly in your browser or on FlexiFile servers with automatic 30-minute deletion.',
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Convert', path: '/convert' },
    ],
  },
  '/discover': {
    path: '/discover',
    title: 'File Format Guides & Technical References | FlexiFile',
    description:
      'Learn how document, image, audio, video, archive, and data formats work, compare compression trade-offs, and pick the right target format for your workflow.',
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Discover', path: '/discover' },
    ],
  },
  '/discover/documents': {
    path: '/discover/documents',
    title: 'Document Formats Guide: PDF, DOCX, Markdown & EPUB | FlexiFile',
    description:
      'Compare PDF, DOCX, Markdown, HTML, ODT, RTF, and EPUB formats to choose the best option for editing, printing, and publishing.',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Discover', path: '/discover' },
      { name: 'Documents', path: '/discover/documents' },
    ],
  },
  '/discover/images': {
    path: '/discover/images',
    title: 'Image Formats Guide: PNG, JPG, WebP, HEIC & SVG | FlexiFile',
    description:
      'Understand lossy vs lossless image formats including PNG, JPG, WebP, AVIF, HEIC, SVG, PSD, and RAW camera files.',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Discover', path: '/discover' },
      { name: 'Images', path: '/discover/images' },
    ],
  },
  '/discover/media': {
    path: '/discover/media',
    title: 'Audio & Video Formats Guide: MP4, MP3, WebM & FLAC | FlexiFile',
    description:
      'Explore video containers and audio codecs including MP4, MOV, MKV, WebM, MP3, WAV, FLAC, and Opus.',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Discover', path: '/discover' },
      { name: 'Audio & Video', path: '/discover/media' },
    ],
  },
  '/discover/archives': {
    path: '/discover/archives',
    title: 'Archive Formats Guide: ZIP, TAR.GZ, 7Z & RAR | FlexiFile',
    description:
      'Compare ZIP, TAR, TAR.GZ, 7Z, and RAR archive formats for cross-platform compatibility and compression ratio.',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Discover', path: '/discover' },
      { name: 'Archives', path: '/discover/archives' },
    ],
  },
  '/discover/data': {
    path: '/discover/data',
    title: 'Structured Data Formats Guide: CSV, JSON, YAML & Parquet | FlexiFile',
    description:
      'Compare CSV, JSON, YAML, XLSX, XML, NDJSON, and Parquet for analytics pipelines, APIs, and spreadsheet exchange.',
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Discover', path: '/discover' },
      { name: 'Data', path: '/discover/data' },
    ],
  },
  '/help': {
    path: '/help',
    title: 'Help Center & Frequently Asked Questions | FlexiFile',
    description:
      'Find answers about supported file formats, upload limits, browser-local processing, privacy retention, and troubleshooting in FlexiFile.',
    changefreq: 'monthly',
    priority: '0.6',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Help Center', path: '/help' },
    ],
  },
  '/privacy': {
    path: '/privacy',
    title: 'Privacy Policy | FlexiFile',
    description:
      'Read how FlexiFile handles uploaded files, local browser conversions, and automatic 30-minute server deletion.',
    changefreq: 'yearly',
    priority: '0.4',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
  },
  '/terms': {
    path: '/terms',
    title: 'Terms of Service | FlexiFile',
    description:
      'Review the terms of service for using FlexiFile online file conversion tools.',
    changefreq: 'yearly',
    priority: '0.4',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms' },
    ],
  },
  '/security': {
    path: '/security',
    title: 'Security & Data Handling | FlexiFile',
    description:
      'Learn how FlexiFile isolates conversion jobs, encrypts traffic over HTTPS, and removes temporary files after download or expiry.',
    changefreq: 'yearly',
    priority: '0.4',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Security', path: '/security' },
    ],
  },
};

export const CONVERSION_LANDING_PAGES = [
  {
    slug: 'pdf-to-docx',
    path: '/convert/pdf-to-docx',
    from: 'pdf',
    to: 'docx',
    category: 'documents',
    categoryLabel: 'Documents',
    title: 'PDF to Word Converter - Convert PDF to DOCX Online | FlexiFile',
    description:
      'Convert PDF files to editable Microsoft Word (DOCX) documents online for free. No login, no watermarks, and automatic deletion after 30 minutes.',
    h1: 'Convert PDF to Word Online',
    intro:
      'Turn fixed-layout PDF files into editable DOCX documents you can revise in Microsoft Word, LibreOffice Writer, or Google Docs without retyping text.',
    steps: [
      'Drop your .pdf file into the converter below or click to browse from your device.',
      'Confirm DOCX is selected as the target format.',
      'Start the conversion and download the editable .docx file when processing finishes.',
    ],
    supportedFormats: {
      input: '.pdf (Portable Document Format)',
      output: '.docx (Office Open XML Word Document)',
    },
    limitations: [
      'Maximum upload size is 100 MB per file.',
      'Scanned image-only PDFs without embedded text may preserve pages as images rather than selectable paragraphs.',
      'Complex multi-column magazine layouts can require minor spacing adjustments after conversion.',
    ],
    faqs: [
      {
        question: 'Does FlexiFile add watermarks to converted Word documents?',
        answer:
          'No. Converted DOCX files contain only your document content with no watermarks, banners, or branding.',
      },
      {
        question: 'How long are uploaded PDF files stored on FlexiFile?',
        answer:
          'Server-processed files are deleted immediately after download or automatically purged within 30 minutes.',
      },
      {
        question: 'Can I convert the edited DOCX back to PDF later?',
        answer:
          'Yes. Use the Word to PDF converter on FlexiFile to export your revised DOCX back to a clean PDF.',
      },
    ],
    relatedSlugs: ['docx-to-pdf', 'csv-to-json', 'png-to-webp'],
    guidePath: '/discover/documents',
    guideLabel: 'Read the Document Formats Guide',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    slug: 'docx-to-pdf',
    path: '/convert/docx-to-pdf',
    from: 'docx',
    to: 'pdf',
    category: 'documents',
    categoryLabel: 'Documents',
    title: 'Word to PDF Converter - Convert DOCX to PDF Online | FlexiFile',
    description:
      'Convert Microsoft Word (DOCX) files to PDF online with FlexiFile. Preserve document formatting for sharing, archiving, and printing with zero watermarks.',
    h1: 'Convert Word to PDF Online',
    intro:
      'Export DOCX documents to standard PDF files so contracts, resumes, and reports look consistent across every operating system and PDF viewer.',
    steps: [
      'Upload your .docx document using drag-and-drop or the file picker below.',
      'Verify PDF is set as the output format.',
      'Click Convert and download your ready-to-share .pdf document.',
    ],
    supportedFormats: {
      input: '.docx (Microsoft Word Document)',
      output: '.pdf (Portable Document Format)',
    },
    limitations: [
      'Maximum upload size is 100 MB per file.',
      'Custom desktop fonts not installed in standard Linux font packs may fall back to metrics-compatible fonts.',
      'Password-protected DOCX files must be unlocked before uploading.',
    ],
    faqs: [
      {
        question: 'Will my tables and headings stay intact in the PDF?',
        answer:
          'Yes. FlexiFile renders DOCX structure, headings, tables, and embedded images into a paginated PDF document.',
      },
      {
        question: 'Do I need a Microsoft Office license to convert DOCX to PDF?',
        answer:
          'No. FlexiFile runs open-source document engines on the backend, so no Office installation or account is required.',
      },
      {
        question: 'Are my uploaded Word documents kept private?',
        answer:
          'All traffic runs over HTTPS and temporary files are automatically purged after download or within 30 minutes.',
      },
    ],
    relatedSlugs: ['pdf-to-docx', 'csv-to-json', 'jpg-to-png'],
    guidePath: '/discover/documents',
    guideLabel: 'Read the Document Formats Guide',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    slug: 'png-to-webp',
    path: '/convert/png-to-webp',
    from: 'png',
    to: 'webp',
    category: 'images',
    categoryLabel: 'Images',
    title: 'PNG to WebP Converter - Convert PNG to WebP Online | FlexiFile',
    description:
      'Convert PNG images to lightweight WebP files directly in your browser with FlexiFile. Keep transparency while reducing file size for faster web pages.',
    h1: 'Convert PNG to WebP Online',
    intro:
      'Shrink PNG screenshots, UI assets, and graphics into modern WebP images while preserving alpha transparency for faster website loading and stronger Core Web Vitals.',
    steps: [
      'Select or drop one or more .png images into the converter below.',
      'Adjust quality or maximum width if you want smaller output files.',
      'Convert locally in your browser and download the .webp image right away.',
    ],
    supportedFormats: {
      input: '.png (Portable Network Graphics)',
      output: '.webp (WebP Image Format)',
    },
    limitations: [
      'Browser-local WebP encoding runs directly on your device; very large multi-megapixel files depend on available browser memory.',
      'All modern browsers support WebP, though older legacy desktop apps may still prefer PNG or JPG.',
    ],
    faqs: [
      {
        question: 'Does converting PNG to WebP keep transparent backgrounds?',
        answer:
          'Yes. WebP supports full alpha transparency, so transparent logos and icons keep clean edges.',
      },
      {
        question: 'Are my PNG images uploaded to a server?',
        answer:
          'Standard PNG to WebP conversions run locally in your browser using FlexiFile hybrid processing, so files stay on your device.',
      },
      {
        question: 'How much smaller is WebP compared to PNG?',
        answer:
          'WebP typically cuts PNG file sizes by 25% to 70% depending on image detail and the quality setting you choose.',
      },
    ],
    relatedSlugs: ['webp-to-png', 'jpg-to-png', 'heic-to-jpg'],
    guidePath: '/discover/images',
    guideLabel: 'Read the Image Formats Guide',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    slug: 'jpg-to-png',
    path: '/convert/jpg-to-png',
    from: 'jpg',
    to: 'png',
    category: 'images',
    categoryLabel: 'Images',
    title: 'JPG to PNG Converter - Convert JPG to PNG Online | FlexiFile',
    description:
      'Convert JPG and JPEG photos to lossless PNG images online with FlexiFile. Fast browser-local conversion with no registration or watermarks.',
    h1: 'Convert JPG to PNG Online',
    intro:
      'Convert compressed JPG photos into lossless PNG files when you need a format for graphic editing, overlays, or tools that require PNG input.',
    steps: [
      'Drag and drop your .jpg or .jpeg image into the converter below.',
      'Keep PNG selected as the target format.',
      'Click Convert and save the resulting .png file.',
    ],
    supportedFormats: {
      input: '.jpg / .jpeg (Joint Photographic Experts Group)',
      output: '.png (Portable Network Graphics)',
    },
    limitations: [
      'Converting JPG to PNG prevents further generation loss during editing, but it cannot restore detail already discarded by JPEG compression.',
      'PNG files are lossless and usually larger than the original JPG.',
    ],
    faqs: [
      {
        question: 'Does JPG to PNG conversion work with .jpeg files too?',
        answer:
          'Yes. Both .jpg and .jpeg extensions are treated identically and convert cleanly to .png.',
      },
      {
        question: 'Can I resize the image while converting JPG to PNG?',
        answer:
          'Yes. Expand the image options inside the converter to set a maximum width before converting.',
      },
      {
        question: 'Does this conversion run locally in my browser?',
        answer:
          'Yes. Standard JPG to PNG conversion runs directly in your browser with no server upload required.',
      },
    ],
    relatedSlugs: ['png-to-webp', 'webp-to-png', 'heic-to-jpg'],
    guidePath: '/discover/images',
    guideLabel: 'Read the Image Formats Guide',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    slug: 'webp-to-png',
    path: '/convert/webp-to-png',
    from: 'webp',
    to: 'png',
    category: 'images',
    categoryLabel: 'Images',
    title: 'WebP to PNG Converter - Convert WebP to PNG Online | FlexiFile',
    description:
      'Convert WebP images to universally supported PNG files online for free. Preserves transparency and runs locally in your browser.',
    h1: 'Convert WebP to PNG Online',
    intro:
      'Turn WebP images saved from the web into standard PNG files that open reliably in older image editors, office suites, and print workflows.',
    steps: [
      'Drop your .webp file into the converter below.',
      'Confirm PNG is selected as the target format.',
      'Convert and download the lossless .png output.',
    ],
    supportedFormats: {
      input: '.webp (WebP Image Format)',
      output: '.png (Portable Network Graphics)',
    },
    limitations: [
      'Animated WebP files convert as a static frame in browser-local mode.',
      'Output PNG files are typically larger than the source WebP file.',
    ],
    faqs: [
      {
        question: 'Will transparent areas stay transparent when converting WebP to PNG?',
        answer:
          'Yes. Alpha transparency in the source WebP image is preserved in the output PNG.',
      },
      {
        question: 'Is there a limit on how many WebP files I can convert?',
        answer:
          'No account or daily cap is required. You can convert single files or queue a batch directly in the converter.',
      },
      {
        question: 'Can I convert PNG back to WebP for web publishing?',
        answer:
          'Yes. Use the PNG to WebP converter whenever you want to optimize images back down for web delivery.',
      },
    ],
    relatedSlugs: ['png-to-webp', 'jpg-to-png', 'heic-to-jpg'],
    guidePath: '/discover/images',
    guideLabel: 'Read the Image Formats Guide',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    slug: 'heic-to-jpg',
    path: '/convert/heic-to-jpg',
    from: 'heic',
    to: 'jpg',
    category: 'images',
    categoryLabel: 'Images',
    title: 'HEIC to JPG Converter - Convert iPhone HEIC Photos Online | FlexiFile',
    description:
      'Convert Apple HEIC photos to standard JPG images online with FlexiFile. Open iPhone photos on Windows, Android, and any web form without installing codecs.',
    h1: 'Convert HEIC to JPG Online',
    intro:
      'Convert iPhone and iPad HEIC photos into standard JPG files so you can view, share, and upload them on Windows PCs, Android devices, and legacy web portals.',
    steps: [
      'Upload your .heic photo into the converter below.',
      'Keep JPG selected as the target format.',
      'Click Convert and download the compatible .jpg photo.',
    ],
    supportedFormats: {
      input: '.heic (High Efficiency Image Container)',
      output: '.jpg (JPEG Image)',
    },
    limitations: [
      'Maximum upload size is 100 MB per file.',
      'Live Photo motion clips embedded alongside HEIC are not exported; only the still image frame is converted.',
    ],
    faqs: [
      {
        question: 'Why do iPhones save photos as HEIC instead of JPG?',
        answer:
          'Apple uses HEIC to store photos at roughly half the file size of JPG, but many desktop apps and upload forms still expect JPG.',
      },
      {
        question: 'What happens to my photos after conversion?',
        answer:
          'FlexiFile deletes server-converted files right after download or automatically within 30 minutes.',
      },
      {
        question: 'Can I convert HEIC to PNG or WebP instead?',
        answer:
          'Yes. After dropping your HEIC file, you can switch the output selector to PNG or WebP.',
      },
    ],
    relatedSlugs: ['jpg-to-png', 'png-to-webp', 'webp-to-png'],
    guidePath: '/discover/images',
    guideLabel: 'Read the Image Formats Guide',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    slug: 'mp4-to-mp3',
    path: '/convert/mp4-to-mp3',
    from: 'mp4',
    to: 'mp3',
    category: 'audio-video',
    categoryLabel: 'Audio & Video',
    title: 'MP4 to MP3 Converter - Extract Audio from Video Online | FlexiFile',
    description:
      'Extract MP3 audio tracks from MP4 videos online using FlexiFile and FFmpeg. Free, no registration, and automatic file purge within 30 minutes.',
    h1: 'Convert MP4 to MP3 Online',
    intro:
      'Extract the audio track from an MP4 video recording, lecture, or podcast clip into a portable MP3 audio file powered by FFmpeg.',
    steps: [
      'Drop your .mp4 video file into the converter below.',
      'Confirm MP3 is selected as the output format.',
      'Start the conversion and download your extracted .mp3 audio track.',
    ],
    supportedFormats: {
      input: '.mp4 (MPEG-4 Video Container)',
      output: '.mp3 (MPEG-1 Audio Layer III)',
    },
    limitations: [
      'Maximum upload size is 100 MB per file.',
      'The source MP4 file must contain an audio stream; silent video-only MP4 files cannot produce an MP3 track.',
      'Long high-bitrate videos take longer to process depending on file size.',
    ],
    faqs: [
      {
        question: 'Which engine converts MP4 to MP3 on FlexiFile?',
        answer:
          'FlexiFile uses open-source FFmpeg on the backend to demux and encode the audio stream cleanly to MP3.',
      },
      {
        question: 'Can I extract uncompressed WAV audio from MP4 instead?',
        answer:
          'Yes. After selecting your MP4 file, choose WAV in the target format menu if you need uncompressed audio for editing.',
      },
      {
        question: 'Are uploaded video files kept on the server?',
        answer:
          'No. Uploaded videos and generated MP3 files are purged after download or automatically deleted after 30 minutes.',
      },
    ],
    relatedSlugs: ['pdf-to-docx', 'png-to-webp', 'csv-to-json'],
    guidePath: '/discover/media',
    guideLabel: 'Read the Audio & Video Formats Guide',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    slug: 'csv-to-json',
    path: '/convert/csv-to-json',
    from: 'csv',
    to: 'json',
    category: 'data',
    categoryLabel: 'Data',
    title: 'CSV to JSON Converter - Convert CSV Tables to JSON Online | FlexiFile',
    description:
      'Convert CSV spreadsheet files into clean, structured JSON arrays online with FlexiFile. Free, private, and ready for APIs, scripts, and web apps.',
    h1: 'Convert CSV to JSON Online',
    intro:
      'Transform comma-separated CSV tables into structured JSON records for REST APIs, configuration seeds, JavaScript apps, and data pipelines.',
    steps: [
      'Upload your .csv file into the converter below.',
      'Confirm JSON is selected as the target format.',
      'Click Convert and download the formatted .json output.',
    ],
    supportedFormats: {
      input: '.csv (Comma-Separated Values)',
      output: '.json (JavaScript Object Notation)',
    },
    limitations: [
      'Maximum upload size is 100 MB per file.',
      'The first row of the CSV is used as object property names; malformed quotes or inconsistent column counts should be cleaned before converting.',
    ],
    faqs: [
      {
        question: 'How are CSV headers mapped to JSON keys?',
        answer:
          'Each column name in the header row becomes a key in every JSON object generated for the subsequent data rows.',
      },
      {
        question: 'Can I also convert CSV to XLSX, YAML, or Parquet?',
        answer:
          'Yes. FlexiFile supports converting CSV to JSON, XLSX, YAML, Parquet, and TSV from the same converter.',
      },
      {
        question: 'Does FlexiFile log or retain my dataset?',
        answer:
          'No. Files are processed strictly for your conversion request and deleted after download or within 30 minutes.',
      },
    ],
    relatedSlugs: ['pdf-to-docx', 'docx-to-pdf', 'png-to-webp'],
    guidePath: '/discover/data',
    guideLabel: 'Read the Structured Data Formats Guide',
    changefreq: 'weekly',
    priority: '0.9',
  },
];

export const CATEGORY_HUB_PAGES = [
  {
    slug: 'documents',
    path: '/converters/documents',
    title: 'Document Converters - PDF, DOCX, Markdown & EPUB | FlexiFile',
    description:
      'Convert between 11 document formats including PDF, DOCX, TXT, Markdown, HTML, ODT, RTF, EPUB, MOBI, and PPTX online with FlexiFile.',
    h1: 'Online Document Converters',
    intro:
      'Convert office documents, ebooks, and markup files across 11 supported document formats with zero watermarks and automatic 30-minute cleanup.',
    formats: ['pdf', 'docx', 'txt', 'md', 'html', 'odt', 'rtf', 'epub', 'mobi', 'pptx', 'mdx'],
    featuredSlugs: ['pdf-to-docx', 'docx-to-pdf'],
    guidePath: '/discover/documents',
    guideLabel: 'Document Formats Guide',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    slug: 'images',
    path: '/converters/images',
    title: 'Image Converters - PNG, JPG, WebP, HEIC & SVG | FlexiFile',
    description:
      'Convert across 23 image formats including PNG, JPG, WebP, HEIC, AVIF, SVG, TIFF, PSD, and camera RAW files online with FlexiFile.',
    h1: 'Online Image Converters',
    intro:
      'Convert web graphics, mobile HEIC photos, vector SVGs, and studio RAW images across 23 supported image formats, with browser-local speed for common formats.',
    formats: ['png', 'jpg', 'webp', 'gif', 'bmp', 'tiff', 'ico', 'svg', 'heic', 'avif', 'psd', 'raw', 'exr', 'tga'],
    featuredSlugs: ['png-to-webp', 'jpg-to-png', 'webp-to-png', 'heic-to-jpg'],
    guidePath: '/discover/images',
    guideLabel: 'Image Formats Guide',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    slug: 'audio-video',
    path: '/converters/audio-video',
    title: 'Audio & Video Converters - MP4, MP3, WAV & WebM | FlexiFile',
    description:
      'Convert audio and video files across 19 media formats including MP4, MP3, WAV, FLAC, WebM, MOV, MKV, and AVI powered by FFmpeg.',
    h1: 'Online Audio & Video Converters',
    intro:
      'Extract audio tracks or transcode video containers across 19 supported media formats powered by open-source FFmpeg.',
    formats: ['mp4', 'webm', 'mov', 'mkv', 'avi', 'flv', 'wmv', 'mp3', 'wav', 'flac', 'ogg', 'aac', 'opus'],
    featuredSlugs: ['mp4-to-mp3'],
    guidePath: '/discover/media',
    guideLabel: 'Audio & Video Formats Guide',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    slug: 'archives',
    path: '/converters/archives',
    title: 'Archive Converters - ZIP, TAR.GZ, 7Z & RAR | FlexiFile',
    description:
      'Repack and convert compressed archives across ZIP, TAR, TAR.GZ, TAR.BZ2, TAR.XZ, 7Z, and RAR formats online with FlexiFile.',
    h1: 'Online Archive Converters',
    intro:
      'Convert compressed archive containers across 10 archive formats so bundles unpack cleanly on Windows, macOS, and Linux.',
    formats: ['zip', 'tar', 'tar.gz', 'tar.bz2', 'tar.xz', 'gz', 'bz2', 'xz', '7z', 'rar'],
    featuredSlugs: [],
    guidePath: '/discover/archives',
    guideLabel: 'Archive Formats Guide',
    changefreq: 'weekly',
    priority: '0.7',
  },
  {
    slug: 'data',
    path: '/converters/data',
    title: 'Data Converters - CSV, JSON, YAML, XLSX & Parquet | FlexiFile',
    description:
      'Convert structured datasets across 10 data formats including CSV, JSON, YAML, XLSX, Parquet, XML, NDJSON, TSV, and Feather.',
    h1: 'Online Structured Data Converters',
    intro:
      'Convert tabular and hierarchical datasets across 10 data formats for spreadsheets, APIs, and analytics tooling.',
    formats: ['csv', 'json', 'yaml', 'xlsx', 'parquet', 'xml', 'ndjson', 'tsv', 'feather'],
    featuredSlugs: ['csv-to-json'],
    guidePath: '/discover/data',
    guideLabel: 'Structured Data Formats Guide',
    changefreq: 'weekly',
    priority: '0.8',
  },
];

export const CONVERSION_PAGE_BY_SLUG = Object.assign(
  Object.create(null),
  Object.fromEntries(CONVERSION_LANDING_PAGES.map((page) => [page.slug, page]))
);

export const CATEGORY_HUB_BY_SLUG = Object.assign(
  Object.create(null),
  Object.fromEntries(CATEGORY_HUB_PAGES.map((hub) => [hub.slug, hub]))
);

export function getIndexableSitemapEntries() {
  return [
    ...Object.values(STATIC_ROUTES_SEO).map(({ path, changefreq, priority }) => ({
      path,
      changefreq,
      priority,
    })),
    ...CONVERSION_LANDING_PAGES.map(({ path, changefreq, priority }) => ({
      path,
      changefreq,
      priority,
    })),
    ...CATEGORY_HUB_PAGES.map(({ path, changefreq, priority }) => ({
      path,
      changefreq,
      priority,
    })),
  ];
}
