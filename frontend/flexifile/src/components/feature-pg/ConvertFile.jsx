import React, { useState, useEffect, useRef } from 'react';
import api from '../../../api';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, File, X, Download, ArrowRight, CheckCircle2, AlertCircle, Loader2, FileText, Image, Music, Video, Archive } from 'lucide-react';
import { conversionOptions } from '../../data/convert/options';

const getFileExtension = (filename) => {
    return filename.split('.').pop().toLowerCase();
};

const getFileIcon = (extension) => {
    if (['pdf', 'docx', 'txt', 'md'].includes(extension)) return FileText;
    if (['jpg', 'png', 'webp', 'gif'].includes(extension)) return Image;
    if (['mp3', 'wav'].includes(extension)) return Music;
    if (['mp4', 'avi'].includes(extension)) return Video;
    if (['zip', 'tar', 'gz'].includes(extension)) return Archive;
    return File;
};

const checkIfVideoHasAudio = async (file) => {
    const formData = new FormData();
    formData.append("input_file", file);

    try {
        const res = await api.post("/convert/check-audio", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data.has_audio;
    } catch (err) {
        console.error("Audio check failed:", err);
        return false;
    }
};

const ConvertFile = () => {
    const [file, setFile] = useState(null);
    const [mode, setMode] = useState(null);
    const [loading, setLoading] = useState(false);
    const [downloadUrl, setDownloadUrl] = useState(null);
    const [error, setError] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [availableOptions, setAvailableOptions] = useState([]);
    const [downloaded, setDownloaded] = useState(false);
    const fileInputRef = useRef(null);
    const autoDeleteTimeRef = useRef(null);

    useEffect(() => {
        if (file) {
            const ext = getFileExtension(file.name);
            const options = conversionOptions[ext] || [];
            setAvailableOptions(options);
            setMode(options[0]?.value || null);
        } else {
            setAvailableOptions([]);
            setMode(null);
        }
    }, [file]);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelection(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelection = (selectedFile) => {
        setFile(selectedFile);
        setDownloadUrl(null);
        setError(null);
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFileSelection(e.target.files[0]);
        }
    };

    const removeFile = () => {
        setFile(null);
        setDownloadUrl(null);
        setError(null);
        setDownloaded(false)
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        if (autoDeleteTimeRef.current) {
            clearTimeout(autoDeleteTimeRef.current);
            autoDeleteTimeRef.current = null;
        }
    };

    const getOutputExtension = () => {
        if (!mode) return '';
        const parts = mode.split('-to-');
        if (parts.length === 2) {
            const output = parts[1];
            switch (output) {
                case 'docx': return '.docx';
                case 'pdf': return '.pdf';
                case 'txt': return '.txt';
                case 'markdown': return '.md';
                case 'png': return '.png';
                case 'jpg': return '.jpg';
                case 'webp': return '.webp';
                case 'gif': return '.gif';
                case 'mp3': return '.mp3';
                case 'mp4': return '.mp4';
                case 'avi': return '.avi';
                case 'zip': return '.zip';
                case 'tar': return '.tar';
                case 'gz': return '.gz';
                default: return '';
            }
        }
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select a file first!");
            return;
        }

        if (!mode) {
            setError("Please select a conversion type!");
            return;
        }

        setLoading(true);
        setDownloadUrl(null);
        setError(null);

        try {
            const formData = new FormData();
            formData.append("input_file", file);

            const response = await api.post(`/convert/${mode}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
                responseType: "blob",
            });

            const contentDisposition = response.headers["content-disposition"];
            let filename = "converted-file";
            if (contentDisposition && contentDisposition.includes("filename=")) {
                filename = contentDisposition.split("filename=")[1].replace(/"/g, "");
            } else {
                const baseName = file.name.split('.').slice(0, -1).join('.') || 'converted-file';
                const outputExt = getOutputExtension();
                filename = `${baseName}${outputExt}`
            }

            const blob = new Blob([response.data], {
                type: response.headers["content-type"] || "application/octet-stream",
            });

            const url = window.URL.createObjectURL(blob);
            setDownloadUrl({ url, filename });
            setDownloaded(false);

            // Auto-delete after 30 minuts 
            autoDeleteTimeRef.current = setTimeout(() => {
                cleanupDownloadUrl({ url, filename });
                setDownloadUrl(null);
                setError("File expired after 30 minutes. Please conver again if needed.")
            }, 1800000); // 30 minutes

        } catch (err) {
            console.error("Conversion error:", err);
            setError("Conversion failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const cleanupDownloadUrl = (downloadData) => {
        if (downloadData && downloadData.url) {
            window.URL.revokeObjectURL(downloadData.url);
        }
    };

    const handleDownloadClick = () => {
        setDownloaded(true)

        // Clean up after download
        setTimeout(() => {
            if (autoDeleteTimeRef.current) {
                clearTimeout(autoDeleteTimeRef.current);
                autoDeleteTimeRef.current = null;
            }
            cleanupDownloadUrl(downloadUrl);
            setDownloadUrl(null);

            // Show success message
            setError(null);
        }, 1000); // Small delay to ensure download starts
    };

    useEffect(() => {
        return () => {
            if (downloadUrl) {
                cleanupDownloadUrl(downloadUrl);
            }
            if (autoDeleteTimeRef.current) {
                clearTimeout(autoDeleteTimeRef.current);
            }
        };
    }, [downloadUrl]);

    useEffect(() => {
        const handleFileCheck = async () => {
            if (file) {
                const ext = getFileExtension(file.name);
                const options = conversionOptions[ext] || [];

                // Check for audio if it's a video
                if (["mp4", "avi"].includes(ext)) {
                    const hasAudio = await checkIfVideoHasAudio(file);
                    // Filter out mp3 option if no audio stream
                    const filtered = hasAudio
                        ? options
                        : options.filter((opt) => !opt.value.endsWith("-to-mp3"));
                    setAvailableOptions(filtered);
                } else {
                    setAvailableOptions(options);
                }

                setMode(options[0]?.value || null);
            } else {
                setAvailableOptions([]);
                setMode(null);
            }
        };

        handleFileCheck();
    }, [file]);

    const CurrentFileIcon = file ? getFileIcon(getFileExtension(file.name)) : Upload;

    return (
        <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white py-16 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-semibold mb-4">
                        <Upload className="w-4 h-4" />
                        <span>File Converter</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                        Convert Your Files Instantly
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Drag and drop your file, choose your format, and convert in seconds.
                        Fast, secure, and completely free.
                    </p>
                </motion.div>

                <motion.div
                    className="bg-white rounded-3xl shadow-2xl border-2 border-slate-100 overflow-hidden"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="p-8 md:p-12">
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                                    1
                                </div>
                                <h2 className="text-xl font-bold text-slate-900">Upload Your File</h2>
                            </div>

                            {!file ? (
                                <motion.div
                                    className={`relative border-3 border-dashed rounded-2xl p-12 transition-all duration-300 cursor-pointer
                                        ${dragActive
                                            ? 'border-slate-900 bg-slate-50 scale-[1.02]'
                                            : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
                                        }`}
                                    onDragEnter={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDragOver={handleDrag}
                                    onDrop={handleDrop}
                                    onClick={() => fileInputRef.current?.click()}
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                >
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />

                                    <div className="text-center">
                                        <motion.div
                                            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 mb-4"
                                            animate={dragActive ? { scale: [1, 1.1, 1] } : {}}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Upload className="w-10 h-10 text-slate-600" />
                                        </motion.div>

                                        <p className="text-lg font-semibold text-slate-900 mb-2">
                                            {dragActive ? "Drop your file here" : "Drag & drop your file"}
                                        </p>
                                        <p className="text-sm text-slate-500 mb-4">
                                            or click to browse
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Supports PDF, DOCX, TXT, MD, JPG, PNG and more
                                        </p>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    className="bg-slate-50 rounded-2xl p-6 border-2 border-slate-200"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white border-2 border-slate-200 flex items-center justify-center">
                                            <CurrentFileIcon className="w-6 h-6 text-slate-600" />
                                        </div>

                                        <div className="flex-grow min-w-0">
                                            <p className="font-semibold text-slate-900 truncate">
                                                {file.name}
                                            </p>
                                            <p className="text-sm text-slate-500">
                                                {(file.size / 1024).toFixed(2)} KB
                                            </p>
                                        </div>

                                        <motion.button
                                            onClick={removeFile}
                                            className="flex-shrink-0 w-10 h-10 rounded-lg bg-white hover:bg-red-50 border-2 border-slate-200 hover:border-red-300 flex items-center justify-center transition-colors group"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <X className="w-5 h-5 text-slate-600 group-hover:text-red-600" />
                                        </motion.button>
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        <AnimatePresence>
                            {file && availableOptions.length > 0 && (
                                <motion.div
                                    className="mb-8"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                                            2
                                        </div>
                                        <h2 className="text-xl font-bold text-slate-900">Choose Output Format</h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        {availableOptions.map((option) => {
                                            const OptionIcon = option.icon;
                                            const isSelected = mode === option.value;

                                            return (
                                                <motion.button
                                                    key={option.value}
                                                    onClick={() => setMode(option.value)}
                                                    className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left
                                                        ${isSelected
                                                            ? 'border-slate-900 bg-slate-900 text-white shadow-lg'
                                                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                                                        }`}
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <OptionIcon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-slate-600'}`} />
                                                        <span className="font-semibold">{option.label}</span>
                                                    </div>

                                                    {isSelected && (
                                                        <motion.div
                                                            className="absolute top-2 right-2"
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            transition={{ type: "spring", stiffness: 500 }}
                                                        >
                                                            <CheckCircle2 className="w-5 h-5 text-white" />
                                                        </motion.div>
                                                    )}
                                                </motion.button>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <AnimatePresence>
                            {file && mode && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                                            3
                                        </div>
                                        <h2 className="text-xl font-bold text-slate-900">Convert</h2>
                                    </div>

                                    <motion.button
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3
                                            ${loading
                                                ? 'bg-slate-400 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-slate-900 to-slate-700 hover:from-slate-800 hover:to-slate-600 text-white shadow-xl hover:shadow-2xl'
                                            }`}
                                        whileHover={!loading ? { scale: 1.02 } : {}}
                                        whileTap={!loading ? { scale: 0.98 } : {}}
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-6 h-6 animate-spin" />
                                                <span>Converting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Convert File</span>
                                                <ArrowRight className="w-6 h-6" />
                                            </>
                                        )}
                                    </motion.button>

                                    {loading && (
                                        <motion.div
                                            className="relative mt-4 w-full h-2 rounded-full bg-slate-200 overflow-hidden"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {/* Animated multicolor gradient */}
                                            <motion.div
                                                className="absolute top-0 left-0 h-full"
                                                style={{
                                                    background:
                                                        "linear-gradient(90deg, #2563eb, #16a34a, #facc15, #9ca3af)",
                                                    backgroundSize: "400% 100%",
                                                }}
                                                initial={{ width: "0%", backgroundPosition: "0% 50%" }}
                                                animate={{
                                                    width: ["0%", "100%"],
                                                    backgroundPosition: ["0% 50%", "100% 50%"],
                                                }}
                                                transition={{
                                                    duration: 2.5,
                                                    repeat: Infinity,
                                                    ease: "linear",
                                                }}
                                            />

                                            {/* Optional: soft glowing overlay */}
                                            <motion.div
                                                className="absolute inset-0 bg-white/10 backdrop-blur-[1px]"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 0.3 }}
                                                transition={{ duration: 1 }}
                                            />

                                            {/* Text below the bar */}
                                            <motion.span
                                                className="absolute inset-x-0 -bottom-6 text-center text-xs font-medium text-slate-600"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.4 }}
                                            >
                                                Processing your file...
                                            </motion.span>
                                        </motion.div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    className="mt-6 bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start gap-3"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                >
                                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                    <p className="text-red-800 font-medium">{error}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <AnimatePresence>
                            {downloadUrl && (
                                <motion.div
                                    className="mt-6 bg-green-50 border-2 border-green-200 rounded-xl p-6"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                                        <p className="text-green-800 font-bold text-lg">
                                            Conversion Successful!
                                        </p>
                                    </div>

                                    <motion.a
                                        href={downloadUrl.url}
                                        download={downloadUrl.filename}
                                        onClick={handleDownloadClick}
                                        className="block w-full py-4 rounded-xl bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-bold text-lg transition-all duration-300 text-center shadow-lg hover:shadow-xl"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className="flex items-center justify-center gap-3">
                                            <Download className="w-6 h-6" />
                                            <span>Download</span>
                                        </div>
                                    </motion.a>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <motion.div
                    className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>No file size limits</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>100% secure & private</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>File auto deleted after download or 30 minutes</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ConvertFile;