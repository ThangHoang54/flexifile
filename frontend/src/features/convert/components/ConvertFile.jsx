import React from 'react';
import { Link } from 'react-router-dom';
import {
    Upload,
    X,
    Download,
    ArrowRight,
    CheckCircle2,
    AlertCircle,
    Loader2,
    RotateCcw,
    ShieldCheck,
    Clock,
    HardDrive
} from 'lucide-react';
import { useConversionJob } from '../hooks/useConversionJob';
import { getFileExtension } from '../utils/getFileExtension';
import { getFileIcon } from '../utils/getFileIcon';
import { estimateConversionTime } from '../utils/estimateConversionTime';

const DOWNLOAD_EXPIRY_SEC = 30 * 60; // 30 minutes
const RING_LENGTH = 2 * Math.PI * 16;

const formatFileSize = (bytes) => {
    if (!bytes && bytes !== 0) return '';
    if (bytes >= 1024 * 1024) {
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }
    if (bytes >= 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${bytes} B`;
};

// Sample format chips in the dropzone, color-coded by their actual category
const sampleFormatChips = [
    { ext: 'pdf', cls: 'bg-blue-50 border-blue-200 text-blue-700' },
    { ext: 'docx', cls: 'bg-blue-50 border-blue-200 text-blue-700' },
    { ext: 'png', cls: 'bg-purple-50 border-purple-200 text-purple-700' },
    { ext: 'heic', cls: 'bg-purple-50 border-purple-200 text-purple-700' },
    { ext: 'svg', cls: 'bg-purple-50 border-purple-200 text-purple-700' },
    { ext: 'mp4', cls: 'bg-orange-50 border-orange-200 text-orange-700' },
    { ext: 'mp3', cls: 'bg-orange-50 border-orange-200 text-orange-700' },
    { ext: 'zip', cls: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
    { ext: '7z', cls: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
    { ext: 'csv', cls: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
    { ext: 'json', cls: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
    { ext: 'xlsx', cls: 'bg-indigo-50 border-indigo-200 text-indigo-700' }
];

// Dynamically resolve category theme based on uploaded file extension
const getExtensionTheme = (ext) => {
    const e = (ext || '').toUpperCase();
    const docExts = ['PDF', 'DOCX', 'PPTX', 'EPUB', 'MOBI', 'MD', 'MDX', 'HTML', 'ODT', 'RTF', 'TXT'];
    const imgExts = ['PNG', 'JPG', 'JPEG', 'WEBP', 'SVG', 'HEIC', 'AVIF', 'PSD', 'GIF', 'TIFF', 'BMP', 'ICO', 'EXR', 'TGA', 'RAW', 'CR2', 'NEF', 'ARW', 'DNG', 'RAF', 'ORF', 'RW2', 'PEF'];
    const mediaExts = ['MP4', 'MP3', 'WAV', 'FLAC', 'MKV', 'MOV', 'WEBM', 'AVI', 'AAC', 'M4A', 'OGG', 'OPUS', 'AIFF', 'WMA', 'WMV', 'FLV', 'M2TS', 'TS', 'WV'];
    const archiveExts = ['ZIP', 'RAR', '7Z', 'TAR', 'GZ', 'BZ2', 'XZ', 'TGZ'];
    const dataExts = ['CSV', 'JSON', 'XLSX', 'PARQUET', 'YAML', 'YML', 'XML', 'NDJSON', 'TSV', 'FEATHER'];

    if (docExts.includes(e)) {
        return {
            name: 'Document',
            iconText: 'text-blue-600',
            badge: 'bg-blue-100 text-blue-700',
            btn: 'bg-blue-600 hover:bg-blue-700',
            bar: 'bg-blue-600'
        };
    }
    if (imgExts.includes(e)) {
        return {
            name: 'Image',
            iconText: 'text-purple-600',
            badge: 'bg-purple-100 text-purple-700',
            btn: 'bg-purple-600 hover:bg-purple-700',
            bar: 'bg-purple-600'
        };
    }
    if (mediaExts.includes(e)) {
        return {
            name: 'Audio & Video',
            iconText: 'text-orange-600',
            badge: 'bg-orange-100 text-orange-700',
            btn: 'bg-orange-500 hover:bg-orange-600',
            bar: 'bg-orange-500'
        };
    }
    if (archiveExts.includes(e)) {
        return {
            name: 'Archive',
            iconText: 'text-emerald-600',
            badge: 'bg-emerald-100 text-emerald-700',
            btn: 'bg-emerald-600 hover:bg-emerald-700',
            bar: 'bg-emerald-600'
        };
    }
    if (dataExts.includes(e)) {
        return {
            name: 'Data',
            iconText: 'text-indigo-600',
            badge: 'bg-indigo-100 text-indigo-700',
            btn: 'bg-indigo-600 hover:bg-indigo-700',
            bar: 'bg-indigo-600'
        };
    }
    return {
        name: 'File',
        iconText: 'text-emerald-600',
        badge: 'bg-emerald-100 text-emerald-700',
        btn: 'bg-slate-900 hover:bg-emerald-600',
        bar: 'bg-emerald-600'
    };
};

const ConvertFile = () => {
    const {
        file,
        mode,
        setMode,
        jobStatus,
        downloadUrl,
        errorDetails,
        dragActive,
        availableOptions,
        timeLeft,
        fileInputRef,
        handleDrag,
        handleDrop,
        handleFileSelection,
        removeFile,
        handleSubmit,
        handleDownloadClick,
        MAX_FILE_SIZE_MB
    } = useConversionJob();

    const fileExt = file ? getFileExtension(file.name) : '';
    const CurrentFileIcon = file ? getFileIcon(fileExt) : Upload;
    const extTheme = getExtensionTheme(fileExt);

    const isBusy = jobStatus === 'UPLOADING' || jobStatus === 'CONVERTING';
    const isDone = jobStatus === 'COMPLETED' && downloadUrl && timeLeft > 0;

    const currentStep = !file ? 1 : isDone ? 3 : mode ? 3 : 2;

    const steps = [
        {
            num: 1,
            label: 'Upload Your File',
            desc: 'Drag and drop or browse from your device',
            activeCls: 'bg-orange-500 text-white ring-4 ring-orange-500/15'
        },
        {
            num: 2,
            label: 'Choose Output Format',
            desc: 'Select from compatible target formats',
            activeCls: 'bg-purple-600 text-white ring-4 ring-purple-600/15'
        },
        {
            num: 3,
            label: 'Convert & Download',
            desc: 'Instant download link active for 30 mins',
            activeCls: 'bg-emerald-600 text-white ring-4 ring-emerald-600/15'
        }
    ];

    return (
        <main className="screen-section bg-slate-50 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center animate-fade-in">
                {/* Left Column: Heading, 3-Step Guide & Privacy Guarantees */}
                <div className="lg:col-span-5">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
                        Convert Your Files in Seconds
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                        Drop your file, pick a target format, and download instantly: free, private, and watermark free.
                    </p>

                    {/* 3-Step Progress Guide with Multi-Color Progression */}
                    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs mb-5 space-y-3.5">
                        {steps.map((step) => {
                            const isDoneStep = currentStep > step.num || isDone;
                            const isCurrentStep = currentStep === step.num && !isDone;
                            return (
                                <div key={step.num} className="flex items-start gap-3.5">
                                    <div
                                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 transition-colors ${
                                            isDoneStep
                                                ? 'bg-emerald-600 text-white'
                                                : isCurrentStep
                                                ? step.activeCls
                                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                                        }`}
                                    >
                                        {isDoneStep ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                                    </div>
                                    <div>
                                        <p className={`text-sm font-bold ${isCurrentStep || isDoneStep ? 'text-slate-900' : 'text-slate-500'}`}>
                                            {step.label}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Privacy & File Size Guarantees */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 text-xs text-slate-600 font-medium">
                        <div className="flex items-center gap-2.5 bg-white/80 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
                            <HardDrive className="w-4 h-4 text-orange-500 shrink-0" />
                            <span>Up to {MAX_FILE_SIZE_MB} MB per file</span>
                        </div>
                        <div className="flex items-center gap-2.5 bg-white/80 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
                            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Encrypted transfer & zero watermarks</span>
                        </div>
                        <div className="flex items-center gap-2.5 bg-white/80 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
                            <Clock className="w-4 h-4 text-purple-600 shrink-0" />
                            <span>Automatically deleted after 30 minutes</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Interactive Converter Card */}
                <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200/90 overflow-hidden">
                    <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-purple-600 via-orange-500 to-emerald-500" />

                    <div className="p-5 sm:p-7">
                        {/* Step 1: Dropzone or Selected File */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                                    {file ? `Selected ${extTheme.name} File` : 'Upload a File'}
                                </h2>
                                {file && (
                                    <button
                                        type="button"
                                        onClick={removeFile}
                                        className="text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
                                    >
                                        Change file
                                    </button>
                                )}
                            </div>

                            {!file ? (
                                <div
                                    className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-10 transition-colors duration-150 cursor-pointer ${
                                        dragActive
                                            ? 'border-emerald-600 bg-emerald-50/40'
                                            : 'border-slate-300 hover:border-slate-800 bg-slate-50/60 hover:bg-slate-50'
                                    }`}
                                    onDragEnter={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDragOver={handleDrag}
                                    onDrop={handleDrop}
                                    onClick={() => fileInputRef.current?.click()}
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
                                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/90 shadow-2xs mb-3.5">
                                            <Upload className="w-7 h-7 text-orange-600" />
                                        </div>

                                        <p className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                                            {dragActive ? "Drop your file here" : "Drag & drop your file here"}
                                        </p>
                                        <p className="text-xs sm:text-sm text-slate-500 mb-4">
                                            or <span className="text-emerald-700 font-semibold underline underline-offset-2">click to browse</span> from your device
                                        </p>

                                        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 max-w-md mx-auto">
                                            {sampleFormatChips.map((item) => (
                                                <span
                                                    key={item.ext}
                                                    className={`px-2 py-0.5 text-[11px] font-mono font-semibold border rounded-md ${item.cls}`}
                                                >
                                                    .{item.ext}
                                                </span>
                                            ))}
                                            <span className="px-2 py-0.5 text-[11px] font-semibold bg-slate-200/70 text-slate-700 rounded-md">
                                                +61 more
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/90 flex items-center gap-3.5">
                                    <div className="shrink-0 w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center">
                                        <CurrentFileIcon className={`w-5 h-5 ${extTheme.iconText}`} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold text-slate-900 truncate text-sm sm:text-base">
                                                {file.name}
                                            </p>
                                            {fileExt && (
                                                <span className={`px-2 py-0.5 text-[11px] font-mono font-bold uppercase rounded-md shrink-0 ${extTheme.badge}`}>
                                                    .{fileExt}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {formatFileSize(file.size)} · Ready to convert
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={removeFile}
                                        title="Remove file"
                                        className="shrink-0 w-8 h-8 rounded-lg bg-white hover:bg-red-50 border border-slate-200 hover:border-red-200 flex items-center justify-center transition-colors group cursor-pointer"
                                    >
                                        <X className="w-4 h-4 text-slate-500 group-hover:text-red-600" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Step 2: Output Format Grid */}
                        {file && !isDone && availableOptions.length > 0 && (
                            <div className="mt-5 pt-5 border-t border-slate-100">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                                        Choose Output Format
                                    </h3>
                                    <span className="text-xs font-medium text-slate-500">
                                        {availableOptions.length} compatible format{availableOptions.length > 1 ? 's' : ''}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
                                    {availableOptions.map((option) => {
                                        const OptionIcon = option.icon;
                                        const isSelected = mode === option.value;
                                        const estimated = estimateConversionTime(file, option.value);

                                        return (
                                            <button
                                                key={option.value}
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() => setMode(option.value)}
                                                className={`relative p-3 rounded-xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed ${
                                                    isSelected
                                                        ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                                                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                                                }`}
                                            >
                                                <div className="flex items-center gap-2 pr-5">
                                                    <OptionIcon
                                                        className={`w-4 h-4 shrink-0 ${
                                                            isSelected ? 'text-white' : extTheme.iconText
                                                        }`}
                                                    />
                                                    <span className="font-semibold text-xs sm:text-sm truncate">{option.label}</span>
                                                </div>
                                                <p
                                                    className={`text-[11px] mt-1 ${
                                                        isSelected ? 'text-slate-300' : 'text-slate-500'
                                                    }`}
                                                >
                                                    Est. ~{estimated}s
                                                </p>
                                                {isSelected && (
                                                    <div className="absolute top-3 right-3">
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Step 3: Convert Button & Progress (Uses category color of selected file) */}
                        {file && mode && !isDone && jobStatus !== 'FAILED' && (
                            <div className="mt-5 pt-5 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={isBusy}
                                    className={`w-full py-3.5 rounded-xl font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 shadow-xs text-white cursor-pointer ${
                                        isBusy
                                            ? 'bg-slate-500 cursor-not-allowed'
                                            : extTheme.btn
                                    }`}
                                >
                                    {jobStatus === 'UPLOADING' && (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            <span>Uploading your file securely...</span>
                                        </>
                                    )}
                                    {jobStatus === 'CONVERTING' && (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            <span>Converting your file...</span>
                                        </>
                                    )}
                                    {jobStatus === 'IDLE' && (
                                        <>
                                            <span>Convert {extTheme.name} Now</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>

                                {isBusy && (
                                    <div className="mt-3 w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                                        <div
                                            className={`h-full ${extTheme.bar} transition-all duration-700 ease-out`}
                                            style={{ width: jobStatus === 'UPLOADING' ? '45%' : '92%' }}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Error Block */}
                        {jobStatus === 'FAILED' && errorDetails && (
                            <div className="mt-5 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start justify-between gap-4">
                                <div className="flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="font-bold text-red-900 text-sm">
                                            {(errorDetails.error || "Conversion Failed").replace(/[-–—;]/g, " ")}
                                        </h4>
                                        <p className="text-red-700 text-xs sm:text-sm mt-0.5">
                                            {(errorDetails.message || "").replace(/[-–—;]/g, " ")}
                                        </p>
                                        {errorDetails.cause && (
                                            <p className="text-red-600/80 text-xs mt-1">
                                                {errorDetails.cause.replace(/[-–—;]/g, " ")}
                                            </p>
                                        )}
                                        <Link
                                            to="/discover"
                                            className="inline-block mt-2 text-xs font-semibold text-red-800 underline hover:text-red-950"
                                        >
                                            View all 73 supported formats →
                                        </Link>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={removeFile}
                                    className="text-xs font-semibold text-red-700 hover:text-red-900 px-2.5 py-1 rounded-lg bg-white border border-red-200 shrink-0 cursor-pointer"
                                >
                                    Try Again
                                </button>
                            </div>
                        )}

                        {/* Success / Download Card */}
                        {isDone && (
                            <div className="mt-5 bg-emerald-50/70 border border-emerald-200 rounded-xl p-5">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                        <p className="text-emerald-950 font-bold text-base sm:text-lg">
                                            Your file is ready!
                                        </p>
                                    </div>
                                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-white border border-emerald-200 text-emerald-800">
                                        {(downloadUrl.filename || "").replace(/[-–—;]/g, "_")}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3.5 mb-4 p-3.5 bg-white border border-emerald-200/80 rounded-xl">
                                    <svg className="w-9 h-9 shrink-0 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                                        <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-emerald-100" strokeWidth="3.5" />
                                        <circle
                                            cx="18" cy="18" r="16" fill="none"
                                            className="stroke-current text-emerald-600"
                                            strokeWidth="3.5" strokeLinecap="round"
                                            strokeDasharray={RING_LENGTH}
                                            strokeDashoffset={RING_LENGTH * (1 - Math.max(0, timeLeft / DOWNLOAD_EXPIRY_SEC))}
                                            style={{ transition: 'stroke-dashoffset 1s linear' }}
                                        />
                                    </svg>
                                    <div>
                                        <p className="text-slate-800 text-xs sm:text-sm font-semibold">
                                            Download link active for{' '}
                                            <span className="font-bold tabular-nums text-emerald-700">
                                                {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                                            </span>{' '}
                                            mins
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Automatically deleted from our servers after 30 minutes.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-2.5">
                                    <a
                                        href={downloadUrl.url}
                                        download={downloadUrl.filename}
                                        onClick={handleDownloadClick}
                                        className="flex-1 py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-center text-sm shadow-xs transition-colors no-underline flex items-center justify-center gap-2"
                                    >
                                        <Download className="w-4 h-4" />
                                        <span>Download Converted File</span>
                                    </a>

                                    <button
                                        type="button"
                                        onClick={removeFile}
                                        className="py-3 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <RotateCcw className="w-4 h-4" />
                                        <span>Convert Another</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ConvertFile;
