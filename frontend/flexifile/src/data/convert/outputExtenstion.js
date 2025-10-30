export const getOutputExtension = (mode) => {
        if (!mode) return '';
        const parts = mode.split('-to-');
        if (parts.length === 2) {
            const output = parts[1];
            switch (output) {
                // ===== DOCUMENT =====
                case 'docx': return '.docx';
                case 'pdf': return '.pdf';
                case 'txt': return '.txt';
                case 'markdown': return '.md';
                case 'html': return '.html';
                case 'odt': return '.odt';
                case 'rtf': return '.rtf';
                case 'epub': return '.epub';
                case 'mobi': return '.mobi';
                case 'pptx': return '.pptx';
                case 'mdx': return '.mdx';
                // ===== IMAGE =====
                case 'png': return '.png';
                case 'jpg': return '.jpg';
                case 'webp': return '.webp';
                case 'gif': return '.gif';
                case 'bmp': return '.bmp';
                case 'ico': return '.ico';
                case 'svg': return '.svg';
                case 'heic': return '.heic';
                case 'avif': return '.avif';
                case 'psd': return '.psd';
                case 'raw': return '.raw';
                case 'cr2': return '.cr2';
                case 'nef': return '.nef';
                case 'arw': return '.arw';
                case 'raf': return '.raf';
                case 'orf': return '.orf';
                case 'rw2': return '.rw2';
                case 'pef': return '.pef';
                case 'dng': return '.dng';
                case 'exr': return '.exr';
                case 'tga': return '.tga';
                // ===== MEDIA =====
                case 'mp3': return '.mp3';
                case 'wav': return '.wav';
                case 'flac': return '.flac';
                case 'ogg': return '.ogg';
                case 'aac': return '.aac';
                case 'm4c': return '.m4c';
                case 'opus': return '.opus';
                case 'wma': return '.wma';
                case 'aiff': return '.aiff';
                case 'wv': return '.wv';

                case 'mp4': return '.mp4';
                case 'webm': return '.webm';
                case 'mov': return '.mov';
                case 'mkv': return '.mkv';
                case 'avi': return '.avi';
                case 'flv': return '.flv';
                case 'wmv': return '.wmv';
                case 'm2ts': return '.m2ts';
                case 'ts': return '.ts';
                // ===== ARCHIVES =====
                case 'zip': return '.zip';
                case 'tar': return '.tar';
                case 'tar.gz': return '.tar.gz';
                case 'tar.bz2': return '.tar.bz2';
                case 'tar.xz': return '.tar.xz';
                case 'tgz': return '.tgz';
                case 'tbz': return '.tbz';
                case 'txz': return '.txz';
                case 'gz': return '.gz';
                case 'bz2': return '.bz2';
                case 'xz': return 'xz';
                case '7z': return '.7z';
                case 'rar': return '.rar';
                // ===== DATA =====
                case 'csv': return '.csv';
                case 'json': return '.json';
                case 'yaml': return '.yaml';
                case 'yml': return '.yml';
                case 'xlsx': return '.xlsx';
                case 'parquet': return '.parquet';
                case 'xml': return '.xml';
                case 'ndjson': return '.ndjson';
                case 'tsv': return '.tsv';
                case 'feather': return '.feather';
                default: return '';
            }
        }
        return '';
    };