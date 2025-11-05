import { getFileExtension } from './getFileExtension';

/**
 * --- Format Definitions ---
 * Defines the category for each format to understand its type.
 */
const formats = {
    document: ['txt', 'md', 'html', 'pdf', 'docx', 'odt', 'rtf', 'epub', 'mobi', 'pptx', 'mdx'],
    image: ['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif', 'tiff', 'ico', 'svg', 'heic', 'avif', 'psd', 'raw', 'cr2', 'nef', 'arw', 'raf', 'orf', 'rw2', 'pef', 'dng', 'exr', 'tga'],
    audio: ['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'opus', 'wma', 'aiff', 'wv'],
    video: ['mp4', 'avi', 'mov', 'mkv', 'webm', 'flv', 'wmv', 'm2ts', 'ts'],
    archive: ['zip', 'tar', 'tar.gz', 'tar.bz2', 'tar.xz', 'gz', 'bz2', 'xz', '7z', 'rar'],
    data: ['csv', 'json', 'yaml', 'yml', 'xlsx', 'parquet', 'xml', 'ndjson', 'tsv', 'feather']
};

/**
 * --- Category Helper ---
 * Gets the "category" for a given format.
 * @param {string} format
 * @returns {string}
 */
const getFormatCategory = (format) => {
    if (!format) return 'unknown';
    for (const category in formats) {
        if (formats[category].includes(format)) {
            return category;
        }
    }
    return 'unknown';
};

/**
 * --- ADVANCED HEURISTIC (CLIENT-SIDE) ---
 *
 * This function provides a much more accurate "best-guess" by considering
 * the *conversion path* (fromFormat -> toFormat) based on the known
 * libraries and complexities from the FlexiFile README.
 *
 * @param {File} file - The user's file object.
 * @param {string} mode - The target output format (e.g., "docx", "mp3", "gif").
 * @returns {string} Estimated time in seconds, or null.
 */
export const estimateConversionTime = (file, mode) => {
    if (!file || !mode) return null;

    const sizeMB = file.size / (1024 * 1024);
    const fromFormat = getFileExtension(file.name);
    const toFormat = mode.toLowerCase();

    if (!fromFormat || !toFormat) return null;

    const fromCategory = getFormatCategory(fromFormat);
    const toCategory = getFormatCategory(toFormat);

    // --- Define Complexity Profiles ---
    // { base: (seconds), perMB: (seconds) }
    let costProfile = { base: 2.0, perMB: 0.8 }; // Default (e.g., txt-to-md)

    // --- 1. Video Conversions ---
    if (fromCategory === 'video') {
        if (toCategory === 'video') {
            // Start with the default video-to-video re-encode cost
            costProfile = { base: 10.0, perMB: 3.5 }; // e.g., MP4 -> AVI
            
            // --- Specific override for WEBM/MKV ---
            // These container formats, especially with VP9/AV1/H.265 codecs can be more intensive to encode.
            if (fromFormat === 'webm' || toFormat === 'webm' || fromFormat === 'mkv' || toFormat === 'mkv') {
                costProfile = { base: 11.0, perMB: 4.0 }; // Slightly higher cost
            }
        } else if (toCategory === 'audio') {
            costProfile = { base: 5.0, perMB: 1.0 }; // Audio extraction (e.g., MP4 -> MP3)
        } else if (toFormat === 'gif') {
            costProfile = { base: 8.0, perMB: 3.0 }; // GIF creation (slow)
        }
    }
    else if (fromFormat === 'gif' && toCategory === 'video') {
        costProfile = { base: 4.0, perMB: 1.5 }; // GIF -> MP4
    }

    // --- 2. Document Conversions (High Complexity) ---
    else if (fromCategory === 'document' || toCategory === 'document') {
        // PDF is the slowest operation
        if (fromFormat === 'pdf' || toFormat === 'pdf') {
            costProfile = { base: 5.0, perMB: 2.5 };
        }
        // Specific Override: PDF -> DOCX is *extremely* slow
        if (fromFormat === 'pdf' && toFormat === 'docx') {
            costProfile = { base: 8.0, perMB: 5.0 }; // Uses pdf2docx
        }
        // HTML -> PDF is also slow (uses Playwright)
        if (fromFormat === 'html' && toFormat === 'pdf') {
            costProfile = { base: 6.0, perMB: 2.0 };
        }
    }

    // --- 3. Image Conversions ---
    else if (fromCategory === 'image' || toCategory === 'image') {
        // Simple raster-to-raster (fast)
        costProfile = { base: 1.5, perMB: 0.7 };
        
        // Complex/Pro formats (slower parsing)
        if (fromFormat === 'psd' || fromFormat === 'svg' || fromCategory === 'raw') {
            costProfile = { base: 4.0, perMB: 1.5 }; // (e.g., SVG -> PNG, CR2 -> JPG)
        }
    }

    // --- 4. Data Conversions ---
    else if (fromCategory === 'data') {
        // Simple CSV/JSON (fast)
        costProfile = { base: 2.0, perMB: 0.5 };
        
        // Complex Parquet/Excel (slower)
        if (fromFormat === 'xlsx' || toFormat === 'xlsx' || fromFormat === 'parquet' || toFormat === 'parquet') {
            costProfile = { base: 3.5, perMB: 1.2 }; // (e.g., XLSX -> CSV)
        }
    }
    
    // --- 5. Archive & Audio ---
    else if (fromCategory === 'archive' || toCategory === 'archive') {
        costProfile = { base: 3.0, perMB: 1.4 }; // Re-compression
    }
    else if (fromCategory === 'audio') {
        costProfile = { base: 3.0, perMB: 1.2 }; // Audio re-encode
    }

    // --- Compute estimated seconds ---
    const estimatedSeconds = costProfile.base + (sizeMB * costProfile.perMB);

    // 90s is a reasonable max for a web app. Anything longer
    // should just say "This may take a few minutes."
    return Math.min(Math.max(estimatedSeconds, 1.5), 90).toFixed(1);
};