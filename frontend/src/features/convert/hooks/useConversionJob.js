import { useState, useEffect, useRef } from 'react';
import { checkAudioStream, processConversion } from '../api/conversionClient';
import { getFileExtension } from '../utils/getFileExtension';
import { getOutputExtension } from '../utils/getOutputExtenstion'; 
import { conversionOptions } from '../data/options';

const DOWNLOAD_EXPIRY_MS = 30 * 60 * 1000; 
const MAX_FILE_SIZE_MB = 100; 
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

// Helper to match the backend routing categories
const getCategoryByExtension = (ext) => {
    if (['pdf', 'docx', 'txt', 'md', 'html', 'odt', 'rtf', 'epub', 'mobi', 'pptx', 'mdx'].includes(ext)) return 'document';
    if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff', 'ico', 'svg', 'heic', 'avif', 'psd', 'exr', 'tga', 'raw', 'cr2', 'nef', 'arw', 'raf', 'orf', 'rw2', 'pef', 'dng'].includes(ext)) return 'image';
    if (['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'wma', 'aiff', 'opus', 'wv', 'mp4', 'avi', 'mov', 'mkv', 'webm', 'wmv', 'flv', 'm2ts', 'ts'].includes(ext)) return 'media';
    if (['zip', 'tar', 'tar.gz', 'tar.bz2', 'tar.xz', 'gz', 'bz2', 'xz', '7z', 'rar'].includes(ext)) return 'archive';
    return 'data'; // Fallback for csv, json, yaml, etc.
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
    
    const fileInputRef = useRef(null);
    const autoDeleteTimeRef = useRef(null);

    useEffect(() => {
        const evaluateSelectedFile = async () => {
            if (file) {
                const ext = getFileExtension(file.name);
                const options = conversionOptions[ext] || [];
                const audioOnlyFormats = ["mp3", "wav", "ogg", "aac", "flac", "m4c"];

                if (["mp4", "avi", "mkv", "mov", "webm", "flv"].includes(ext)) {
                    setJobStatus('CONVERTING'); // Engaging processing block
                    const hasAudio = await checkAudioStream(file);
                    const filtered = hasAudio
                        ? options
                        : options.filter((opt) => {
                            const outputFormat = opt.value.split("-to-")[1];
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
        
        // If the state machine hits an error, start the 15-second countdown
        if (jobStatus === 'FAILED' && errorContext) {
            errorTimeout = setTimeout(() => {
                // Silently clear the error from the screen
                setErrorContext(null);
                
                if (!file) {
                    resetConversionState();
                } else {
                    setJobStatus('IDLE'); 
                }
            }, 15000); // 15 seconds
        }
        
        // Cleanup function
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
                error: "File Too Large",
                message: `Your file exceeds the ${MAX_FILE_SIZE_MB} MB size limit. Please select a smaller file.`,
                cause: `Maximum supported file size is ${MAX_FILE_SIZE_MB} MB.`
            });
            setJobStatus('FAILED');
            resetConversionState();
            return;
        }

        if (!supported.includes(ext)) {
            setErrorContext({
                error: "Unsupported File Format",
                message: `We don't support .${ext || "unknown"} files yet.`,
                cause: "Please upload one of our 73 supported document, image, media, archive, or data formats."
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

        setJobStatus('UPLOADING');
        setLoading(true);
        setErrorContext(null);
        setDownloadUrl(null);

        try {
            // Extract values 
            const ext = getFileExtension(file.name);
            const category = getCategoryByExtension(ext);
            const targetFormat = mode.split('-to-')[1]; 

            setJobStatus('CONVERTING');

            // Transmit the payload
            const response = await processConversion(file, category, targetFormat);
            
            // Extract the download_url 
            const backendDownloadPath = response.data?.download_url;
            
            const baseUrl = import.meta.env.VITE_BACKEND_DEPLOY_BASEURL || import.meta.env.VITE_BACKEND_LOCAL_BASEURL || 'http://localhost:8001';
            const fullDownloadUrl = backendDownloadPath.startsWith('http') 
                ? backendDownloadPath 
                : `${baseUrl}${backendDownloadPath}`;

            const baseName = file.name.split('.').slice(0, -1).join('.') || 'converted-file';
            const filename = `${baseName}.${targetFormat}`;

            // Set the state using the backend's storage URL rather than a local memory Blob
            setDownloadUrl({ url: fullDownloadUrl, filename });
            setJobStatus('COMPLETED');

            // Start retention timer
            if (autoDeleteTimeRef.current) clearInterval(autoDeleteTimeRef.current);
            const expiryTime = Date.now() + DOWNLOAD_EXPIRY_MS;
            setTimeLeft(DOWNLOAD_EXPIRY_MS / 1000);

            autoDeleteTimeRef.current = setInterval(() => {
                const remaining = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));
                setTimeLeft(remaining);
                if (remaining <= 0) {
                    clearInterval(autoDeleteTimeRef.current);
                    setDownloadUrl(null);
                    setErrorContext({
                        error: "Link Purged",
                        message: "The download URL has expired. Files have been wiped from the backend storage.",
                        cause: "Retention window expired."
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
        setTimeout(() => {
            removeFile();
        }, 1200);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
        else if (e.type === "dragleave") setDragActive(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files?.[0]) handleFileSelection(e.dataTransfer.files[0]);
    };

    return {
        file, mode, setMode, loading, jobStatus, downloadUrl, error: errorContext?.message || null, errorDetails: errorContext, dragActive, availableOptions, timeLeft,
        fileInputRef, handleDrag, handleDrop, handleFileSelection, removeFile, handleSubmit, handleDownloadClick, MAX_FILE_SIZE_MB
    };
};