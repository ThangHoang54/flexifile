import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Download, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useConversionJob } from '../hooks/useConversionJob';
import { getFileExtension } from '../utils/getFileExtension';
import { getFileIcon } from '../utils/getFileIcon';
import { estimateConversionTime } from '../utils/estimateConversionTime';

const DOWNLOAD_EXPIRY_SEC = 30 * 60; // 30 minutes

const ConvertFile = () => {
    const {
        file, mode, setMode, jobStatus, downloadUrl, errorDetails, dragActive, availableOptions, timeLeft,
        fileInputRef, handleDrag, handleDrop, handleFileSelection, removeFile, handleSubmit, handleDownloadClick, MAX_FILE_SIZE_MB
    } = useConversionJob();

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
                        {/* Step 1: Upload File */}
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
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files.length > 0) {
                                                handleFileSelection(e.target.files[0]);
                                            }
                                        }}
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

                        {/* Step 2: Formats Selector Layout */}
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
                                            const estimated = estimateConversionTime(file, option.value);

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
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <OptionIcon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-slate-600'}`} />
                                                        <span className="font-semibold">{option.label}</span>
                                                    </div>
                                                    <p className={`text-xs mt-1 ${isSelected ? 'text-slate-200' : 'text-slate-500'}`}>
                                                        ~{estimated}s estimated
                                                    </p>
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
                        
                        {/* Step 3: Trigger Activity Buttons */}
                        <AnimatePresence>
                            {file && mode && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {(jobStatus === 'IDLE' || jobStatus === 'UPLOADING' || jobStatus === 'CONVERTING') && (
                                        <>
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">3</div>
                                                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Convert</h2>
                                            </div>

                                            <button
                                                onClick={handleSubmit}
                                                disabled={jobStatus === 'UPLOADING' || jobStatus === 'CONVERTING'}
                                                className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg text-white
                                                    ${(jobStatus === 'UPLOADING' || jobStatus === 'CONVERTING') 
                                                        ? 'bg-slate-400 cursor-not-allowed' 
                                                        : 'bg-gradient-to-r from-slate-900 to-slate-700 hover:from-slate-800 hover:to-slate-600'}`}
                                            >
                                                {jobStatus === 'UPLOADING' && (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        <span>Uploading File Stream...</span>
                                                    </>
                                                )}
                                                {jobStatus === 'CONVERTING' && (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin text-indigo-500" />
                                                        <span>Processing Server Conversion...</span>
                                                    </>
                                                )}
                                                {jobStatus === 'IDLE' && (
                                                    <>
                                                        <span>Convert File</span>
                                                        <ArrowRight className="w-5 h-5" />
                                                    </>
                                                )}
                                            </button>
                                        </>
                                    )}

                                    {(jobStatus === 'UPLOADING' || jobStatus === 'CONVERTING') && (
                                        <div className="relative mt-5 w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200 shadow-inner">
                                            <motion.div
                                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600"
                                                style={{ backgroundSize: "200% 100%" }}
                                                initial={{ width: "10%" }}
                                                animate={{ 
                                                    width: jobStatus === 'UPLOADING' ? "40%" : "95%",
                                                    backgroundPosition: ["0% 50%", "100% 50%"]
                                                }}
                                                transition={{
                                                    width: { duration: 1.5, ease: "easeOut" },
                                                    backgroundPosition: { repeat: Infinity, duration: 2, ease: "linear" }
                                                }}
                                            />
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Error Context Block Reporting */}
                        <AnimatePresence>
                            {jobStatus === 'FAILED' && errorDetails && (
                                <motion.div
                                    className="mt-6 bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start gap-3 shadow-sm"
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                >
                                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="font-bold text-red-900 text-sm">{errorDetails.error || "Execution Fault"}</h4>
                                        <p className="text-red-700 text-xs mt-0.5">{errorDetails.message}</p>
                                        <p className="text-red-500/80 text-[11px] mt-1 font-mono">Cause: {errorDetails.cause}</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Success / Secure Link Purge Controllers */}
                        <AnimatePresence>
                            {jobStatus === 'COMPLETED' && downloadUrl && timeLeft > 0 && (
                                <motion.div
                                    className="mt-6 bg-green-50 border-2 border-green-200 rounded-2xl p-6 shadow-sm"
                                    initial={{ opacity: 0, scale: 0.97 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                >
                                    <div className="flex items-center gap-2.5 mb-4">
                                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                                        <p className="text-green-900 font-bold text-lg tracking-tight">Conversion Successful!</p>
                                    </div>

                                    <div className="flex items-center gap-4 mb-5 p-4 bg-green-100/60 border border-green-200 rounded-xl">
                                        <div className="w-10 h-10 flex-shrink-0">
                                            <svg className="w-full h-full" viewBox="0 0 36 36">
                                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-green-200" strokeWidth="3.5" />
                                                <motion.circle
                                                    cx="18" cy="18" r="16" fill="none" className="stroke-current text-green-600"
                                                    strokeWidth="3.5" strokeLinecap="round" transform="rotate(-90 18 18)"
                                                    initial={{ pathLength: 1 }}
                                                    animate={{ pathLength: Math.max(0, timeLeft / DOWNLOAD_EXPIRY_SEC) }}
                                                    transition={{ duration: 1, ease: "linear" }}
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-green-800 text-sm font-semibold">
                                                Download token expires in <span className="font-bold tabular-nums text-green-700">
                                                    {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                                                    </span> minutes
                                            </p>
                                            <p className="text-xs text-green-600 mt-0.5">Your files will be automatically deleted from memory buffers.</p>
                                        </div>
                                    </div>

                                    <motion.a
                                        href={downloadUrl.url}
                                        download={downloadUrl.filename}
                                        onClick={handleDownloadClick}
                                        className="block w-full py-4 rounded-xl bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-bold text-center text-base shadow-md hover:shadow-lg transition-all"
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                    >
                                        <div className="flex items-center justify-center gap-2">
                                            <Download className="w-5 h-5" />
                                            <span>Secure Download File</span>
                                        </div>
                                    </motion.a>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 font-medium">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /><span>Max limitation cap: {MAX_FILE_SIZE_MB}MB</span></div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /><span>End-to-End Encryption</span></div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600" /><span>Purged immediately upon exit</span></div>
                </div>
            </div>
        </div>
    );
};

export default ConvertFile;