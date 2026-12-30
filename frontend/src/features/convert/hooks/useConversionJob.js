import { useState, useEffect, useRef } from 'react';
import { checkAudioStream, processConversion } from '../api/conversionClient';
import { getFileExtension } from '../utils/getFileExtension';
import { conversionOptions } from '../data/options';
import { canConvertLocally, convertFileLocally } from '../utils/localConverter';

const DOWNLOAD_EXPIRY_MS = 30 * 60 * 1000;
const MAX_FILE_SIZE_MB = 100;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const HISTORY_STORAGE_KEY = 'flexifile_session_history_v1';
const MAX_HISTORY_ITEMS = 8;

// Keep in-memory copy so local blob: URLs survive route navigation within the same tab
let inMemoryHistory = null;

const loadInitialHistory = () => {
    const now = Date.now();
    if (inMemoryHistory) {
        inMemoryHistory = inMemoryHistory.filter((item) => !item.expiresAt || item.expiresAt > now);
        return inMemoryHistory;
    }

    try {
        const raw = sessionStorage.getItem(HISTORY_STORAGE_KEY);
        if (!raw) {
            inMemoryHistory = [];
            return inMemoryHistory;
        }
        const parsed = JSON.parse(raw);
        inMemoryHistory = Array.isArray(parsed)
            ? parsed.filter((item) => item.engine === 'server' && (!item.expiresAt || item.expiresAt > now))
            : [];
    } catch {
        inMemoryHistory = [];
    }
    return inMemoryHistory;
};

const persistHistory = (items) => {
    inMemoryHistory = items;
    try {
        const serializable = items.filter((item) => item.engine === 'server');
        sessionStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
        // Ignore storage quota errors
    }
};

const getCategoryByExtension = (ext) => {
    if (['pdf', 'docx', 'txt', 'md', 'html', 'odt', 'rtf', 'epub', 'mobi', 'pptx', 'mdx'].includes(ext)) return 'document';
    if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'ico', 'svg', 'heic', 'avif', 'psd', 'exr', 'tga', 'raw', 'cr2', 'nef', 'arw', 'raf', 'orf', 'rw2', 'pef', 'dng'].includes(ext)) return 'image';
    if (['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'wma', 'aiff', 'opus', 'wv', 'mp4', 'avi', 'mov', 'mkv', 'webm', 'wmv', 'flv', 'm2ts', 'ts'].includes(ext)) return 'media';
    if (['zip', 'tar', 'tar.gz', 'tar.bz2', 'tar.xz', 'gz', 'bz2', 'xz', '7z', 'rar'].includes(ext)) return 'archive';
    return 'data';
};

export const useConversionJob = () => {
    const [file, setFile] = useState(null);
    const [mode, setMode] = useState(null);
    const [jobStatus, setJobStatus] = useState('IDLE');
    const [loading, setLoading] = useState(false);
    const [downloadUrl, setDownloadUrl] = useState(null);
    const [errorContext, setErrorContext] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [availableOptions, setAvailableOptions] = useState([]);
    const [timeLeft, setTimeLeft] = useState(null);
    const [history, setHistory] = useState(() => loadInitialHistory());

    const fileInputRef = useRef(null);
    const autoDeleteTimeRef = useRef(null);

    const pushHistoryItem = (entry) => {
        setHistory((prev) => {
            const next = [entry, ...prev].slice(0, MAX_HISTORY_ITEMS);
            persistHistory(next);
            return next;
        });
    };

    const removeHistoryItem = (id) => {
        setHistory((prev) => {
            const target = prev.find((item) => item.id === id);
            if (target?.engine === 'local' && target.url?.startsWith('blob:')) {
                URL.revokeObjectURL(target.url);
            }
            const next = prev.filter((item) => item.id !== id);
            persistHistory(next);
            return next;
        });
    };

    const clearHistory = () => {
        setHistory((prev) => {
            prev.forEach((item) => {
                if (item.engine === 'local' && item.url?.startsWith('blob:')) {
                    URL.revokeObjectURL(item.url);
                }
            });
            persistHistory([]);
            return [];
        });
    };

    // Prune expired server items from history every 30s
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            setHistory((prev) => {
                const filtered = prev.filter((item) => !item.expiresAt || item.expiresAt > now);
                if (filtered.length !== prev.length) {
                    persistHistory(filtered);
                    return filtered;
                }
                return prev;
            });
        }, 30000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const evaluateSelectedFile = async () => {
            if (file) {
                const ext = getFileExtension(file.name);
                const options = conversionOptions[ext] || [];
                const audioOnlyFormats = ['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4c'];

                if (['mp4', 'avi', 'mkv', 'mov', 'webm', 'flv'].includes(ext)) {
                    setJobStatus('CONVERTING');
                    const hasAudio = await checkAudioStream(file);
                    const filtered = hasAudio
                        ? options
                        : options.filter((opt) => {
                              const outputFormat = opt.value.split('-to-')[1];
                              return !audioOnlyFormats.includes(outputFormat);
                          });
                    setAvailableOptions(filtered);
                    setJobStatus('IDLE');
                } else {
                    setAvailableOptions(options);
                }
                setMode(options[0]?.value || null);
            } else {
                setAvailableOptions([]);
                setMode(null);
            }
        };
        evaluateSelectedFile();
    }, [file]);

    useEffect(() => {
        return () => {
            if (autoDeleteTimeRef.current) {
                clearInterval(autoDeleteTimeRef.current);
            }
        };
    }, []);

    // Auto-dismiss Error Context after 15 seconds
    useEffect(() => {
        let errorTimeout;
        if (jobStatus === 'FAILED' && errorContext) {
            errorTimeout = setTimeout(() => {
                setErrorContext(null);
                if (!file) {
                    resetConversionState();
                } else {
                    setJobStatus('IDLE');
                }
            }, 15000);
        }
        return () => {
            if (errorTimeout) clearTimeout(errorTimeout);
        };
    }, [jobStatus, errorContext, file]);

    const handleFileSelection = (selectedFile) => {
        if (!selectedFile) return;
        const ext = getFileExtension(selectedFile.name);
        const supported = Object.keys(conversionOptions);

        if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
            setErrorContext({
                error: 'File Too Large',
                message: `Your file exceeds the ${MAX_FILE_SIZE_MB} MB size limit. Please select a smaller file.`,
                cause: `Maximum supported file size is ${MAX_FILE_SIZE_MB} MB.`
            });
            setJobStatus('FAILED');
            resetConversionState();
            return;
        }

        if (!supported.includes(ext)) {
            setErrorContext({
                error: 'Unsupported File Format',
                message: `We don't support .${ext || 'unknown'} files yet.`,
                cause: 'Please upload one of our 73 supported document, image, media, archive, or data formats.'
            });
            setJobStatus('FAILED');
            resetConversionState();
            return;
        }

        setErrorContext(null);
        setJobStatus('IDLE');
        setFile(selectedFile);
        setDownloadUrl(null);
    };

    const resetConversionState = () => {
        setFile(null);
        setAvailableOptions([]);
        setMode(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const removeFile = () => {
        resetConversionState();
        setDownloadUrl(null);
        setErrorContext(null);
        setTimeLeft(null);
        setJobStatus('IDLE');
        setLoading(false);
        if (autoDeleteTimeRef.current) clearInterval(autoDeleteTimeRef.current);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !mode) return;

        const ext = getFileExtension(file.name);
        const targetFormat = mode.split('-to-')[1];
        const baseName = file.name.split('.').slice(0, -1).join('.') || 'converted-file';
        const filename = `${baseName}.${targetFormat}`;

        setLoading(true);
        setErrorContext(null);
        setDownloadUrl(null);

        // 1. Try instant client-side conversion for supported lightweight pairs
        if (canConvertLocally(ext, targetFormat)) {
            setJobStatus('CONVERTING');
            try {
                const { blob, durationMs } = await convertFileLocally(file, ext, targetFormat);
                const blobUrl = URL.createObjectURL(blob);
                const result = {
                    url: blobUrl,
                    filename,
                    engine: 'local',
                    durationMs,
                    inputSize: file.size,
                    outputSize: blob.size
                };

                setDownloadUrl(result);
                setTimeLeft(DOWNLOAD_EXPIRY_MS / 1000);
                setJobStatus('COMPLETED');
                setLoading(false);

                pushHistoryItem({
                    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                    sourceName: file.name,
                    filename,
                    url: blobUrl,
                    engine: 'local',
                    durationMs,
                    outputSize: blob.size,
                    createdAt: Date.now(),
                    expiresAt: null
                });
                return;
            } catch {
                // Fall back seamlessly to server conversion if local decode fails
            }
        }

        // 2. Server-side conversion for heavy formats (PDF, DOCX, RAW, FFmpeg, Parquet, etc.)
        setJobStatus('UPLOADING');

        try {
            const category = getCategoryByExtension(ext);
            setJobStatus('CONVERTING');

            const response = await processConversion(file, category, targetFormat);
            const backendDownloadPath = response.data?.download_url;

            const baseUrl =
                import.meta.env.VITE_BACKEND_DEPLOY_BASEURL ||
                import.meta.env.VITE_BACKEND_LOCAL_BASEURL ||
                'http://localhost:8001';
            const fullDownloadUrl = backendDownloadPath.startsWith('http')
                ? backendDownloadPath
                : `${baseUrl}${backendDownloadPath}`;

            const expiryTime = Date.now() + DOWNLOAD_EXPIRY_MS;

            setDownloadUrl({
                url: fullDownloadUrl,
                filename,
                engine: 'server',
                inputSize: file.size
            });
            setJobStatus('COMPLETED');

            pushHistoryItem({
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                sourceName: file.name,
                filename,
                url: fullDownloadUrl,
                engine: 'server',
                createdAt: Date.now(),
                expiresAt: expiryTime
            });

            if (autoDeleteTimeRef.current) clearInterval(autoDeleteTimeRef.current);
            setTimeLeft(DOWNLOAD_EXPIRY_MS / 1000);

            autoDeleteTimeRef.current = setInterval(() => {
                const remaining = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));
                setTimeLeft(remaining);
                if (remaining <= 0) {
                    clearInterval(autoDeleteTimeRef.current);
                    setDownloadUrl(null);
                    setErrorContext({
                        error: 'Link Purged',
                        message: 'The download URL has expired. Files have been wiped from the backend storage.',
                        cause: 'Retention window expired.'
                    });
                    setJobStatus('FAILED');
                    setTimeLeft(null);
                }
            }, 1000);
        } catch (formattedError) {
            setErrorContext(formattedError);
            setJobStatus('FAILED');
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadClick = () => {
        // Keep the item accessible in Session History; no longer wipes state immediately
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
        else if (e.type === 'dragleave') setDragActive(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files?.[0]) handleFileSelection(e.dataTransfer.files[0]);
    };

    return {
        file,
        mode,
        setMode,
        loading,
        jobStatus,
        downloadUrl,
        error: errorContext?.message || null,
        errorDetails: errorContext,
        dragActive,
        availableOptions,
        timeLeft,
        history,
        removeHistoryItem,
        clearHistory,
        fileInputRef,
        handleDrag,
        handleDrop,
        handleFileSelection,
        removeFile,
        handleSubmit,
        handleDownloadClick,
        MAX_FILE_SIZE_MB
    };
};
