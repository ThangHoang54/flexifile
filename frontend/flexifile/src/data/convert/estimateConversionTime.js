export const estimateConversionTime = (file, mode) => {
    if (!file || !mode) return null;

    const sizeMB = file.size / (1024 * 1024);
    const baseTime = 1.5; // seconds (baseline for all ops)

    // --- Detect category by mode ---
    const lowerMode = mode.toLowerCase();
    let category = "document";
    if (/(jpg|png|webp|gif|bmp|tiff|heic)/.test(lowerMode)) category = "image";
    else if (/(mp3|wav|ogg|flac|aac|m4a|opus|wma|aiff|wv)/.test(lowerMode)) category = "audio";
    else if (/(mp4|avi|mov|mkv|webm|wmv|flv|m2ts|gif)/.test(lowerMode)) category = "video";
    else if (/(zip|tar|gz|7z|rar|xz)/.test(lowerMode)) category = "archive";
    else if (/(csv|xlsx|json|xml|parquet)/.test(lowerMode)) category = "data";

    // --- Complexity multipliers ---
    const complexity = {
        document: 1.0,
        image: 1.3,
        audio: 1.6,
        video: 3.2,
        archive: 1.4,
        data: 1.1,
    }[category];

    // --- Heavier options boost ---
    let extra = 1.0;
    if (lowerMode.includes("pdf")) extra += 0.3;
    if (lowerMode.includes("mkv") || lowerMode.includes("webm")) extra += 0.5;
    if (lowerMode.includes("gif")) extra += 0.2;
    if (lowerMode.includes("zip") || lowerMode.includes("tar")) extra += 0.2;

    // --- Compute estimated seconds ---
    const estimatedSeconds = baseTime + sizeMB * complexity * extra * 1.7;

    // Clamp to [1s, 90s]
    return Math.min(Math.max(estimatedSeconds, 1), 90).toFixed(1);
};