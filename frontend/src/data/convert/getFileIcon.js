import { FileText, Image, Video, Archive, FileAudioIcon, AlertCircle, DatabaseIcon } from 'lucide-react';

export const getFileIcon = (extension) => {
    if (['pdf', 'docx', 'txt', 'md', 'html', 'odt','rtf', 'epub', 'mobi', 'pptx', 'mdx'].includes(extension)) return FileText;
    if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'ico', 'svg', 'avif', 'psd', 'raw', 'cr2', 'nef', 'arw', 'raf', 'orf', 'rw2', 'pef', 'dng', 'exr', 'tga','heic'].includes(extension)) return Image;
    if (['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'wma', 'aiff', 'opus', 'wv'].includes(extension)) return FileAudioIcon;
    if (['mp4', 'avi', 'mov', 'mkv', 'webm', 'wmv', 'flv', 'm2ts', 'ts'].includes(extension)) return Video;
    if (['zip', 'tar', 'tar.gz', 'tar.bz2', 'tar.xz', 'gz', 'bz2', '7z', 'rar', 'xz', 'tgz', 'tbz', 'txz'].includes(extension)) return Archive;
    if (['csv', 'json', 'yaml', 'yml', 'xlsx', 'parquet', 'xml', 'ndjson', 'tsv', 'feather'].includes(extension)) return DatabaseIcon;
    return AlertCircle; // unsupported type
};
