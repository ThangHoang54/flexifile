import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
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
    HardDrive,
    Zap
} from 'lucide-react';
import { useConversionJob } from '../hooks/useConversionJob';
import { getFileExtension } from '../utils/getFileExtension';
import { getFileIcon } from '../utils/getFileIcon';
import { estimateConversionTime } from '../utils/estimateConversionTime';
import { canConvertLocally } from '../utils/localConverter';
import FilePreview from './FilePreview';
import ConversionHistory from './ConversionHistory';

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

const ConvertFile = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const presetFrom = (searchParams.get('from') || '').toLowerCase().replace(/^\./, '');
    const presetTo = (searchParams.get('to') || '').toLowerCase().replace(/^\./, '');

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
    } = useConversionJob();

    // Accept files dropped directly on the Home Hero Workbench or Universal Drop overlay
    useEffect(() => {
        const initialFile = location.state?.initialFile;
        if (initialFile) {
            handleFileSelection(initialFile);
            navigate(`${location.pathname}${location.search}`, { replace: true, state: null });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.state]);

    // Auto-select target output format when ?to=<ext> query param is present
    useEffect(() => {
        if (!presetTo || availableOptions.length === 0) return;
        const targetAlias = presetTo === 'md' ? 'markdown' : presetTo;
        const matched = availableOptions.find((opt) => {
            const out = (opt.value.split('-to-')[1] || '').toLowerCase();
            return out === presetTo || out === targetAlias;
        });
        if (matched) {
            setMode(matched.value);
        }
    }, [presetTo, availableOptions, setMode]);

    const clearPreset = () => {
        setSearchParams({}, { replace: true });
    };

    const fileExt = file ? getFileExtension(file.name) : '';
    const CurrentFileIcon = file ? getFileIcon(fileExt) : Upload;
    const selectedTargetExt = mode ? (mode.split('-to-')[1] || '') : '';
    const isInstantLocal = Boolean(file && mode && canConvertLocally(fileExt, selectedTargetExt));

    const isBusy = jobStatus === 'UPLOADING' || jobStatus === 'CONVERTING';
    const isDone = jobStatus === 'COMPLETED' && downloadUrl && timeLeft > 0;

    const currentStep = !file ? 1 : isDone ? 3 : mode ? 3 : 2;

    const steps = [
        {
            num: 1,
            code: '01',
            label: 'Upload your file',
            desc: 'Drag and drop or browse from your device'
        },
        {
            num: 2,
            code: '02',
            label: 'Choose output format',
            desc: 'Select from compatible target formats'
        },
        {
            num: 3,
            code: '03',
            label: 'Convert & download',
            desc: 'Temporary download link active for 30 minutes'
        }
    ];

    const handleDropzoneKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
        }
    };

    return (
        <main className="screen-section bg-paper bg-drafting-grid py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start animate-fade-in">
                {/* Left Column: Heading, Tactile Step Switches & Dark Privacy Readout */}
                <div className="lg:col-span-5">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight leading-[1.06] text-balance mb-3">
                        Convert your files in seconds
                        <span className="text-accent">.</span>
                    </h1>
                    <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty mb-7">
                        Drop a file, pick a target format, and download the result. No account or watermarks.
                    </p>

                    {/* Unboxed 3-Step Hairline Progress */}
                    <ol className="divide-y divide-line-strong border-y border-line-strong mb-6">
                        {steps.map((step) => {
                            const isDoneStep = currentStep > step.num || isDone;
                            const isCurrentStep = currentStep === step.num && !isDone;
                            return (
                                <li key={step.num} className="py-3.5 flex items-start gap-3.5">
                                    <div
                                        className={`w-7 h-7 rounded-md flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5 transition-colors ${
                                            isDoneStep
                                                ? 'bg-success text-white'
                                                : isCurrentStep
                                                ? 'bg-accent text-white btn-tactile'
                                                : 'bg-surface text-ink border border-line-strong'
                                        }`}
                                    >
                                        {isDoneStep ? <CheckCircle2 className="w-4 h-4" /> : step.code}
                                    </div>
                                    <div>
                                        <p className={`text-sm font-bold ${isCurrentStep || isDoneStep ? 'text-ink' : 'text-muted'}`}>
                                            {step.label}
                                        </p>
                                        <p className="text-xs text-subtle mt-0.5">
                                            {step.desc}
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    {/* Dark Carbon Hardware Spec Strip */}
                    <div className="bg-chassis text-white rounded-xl border border-chassis-line p-4 space-y-2.5">
                        <div className="flex items-center gap-2.5 text-xs text-chassis-muted">
                            <HardDrive className="w-4 h-4 text-accent-bright shrink-0" />
                            <span>Up to {MAX_FILE_SIZE_MB} MB per file</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs text-chassis-muted">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>TLS 1.3 encrypted transfer with zero watermarks</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs text-chassis-muted">
                            <Clock className="w-4 h-4 text-accent-bright shrink-0" />
                            <span>Deleted automatically from servers after 30 minutes</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Flat Tactile Converter Workspace (Zero nested cards) */}
                <div className="lg:col-span-7">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept={presetFrom ? `.${presetFrom}` : undefined}
                        onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                                handleFileSelection(e.target.files[0]);
                            }
                        }}
                        className="hidden"
                    />

                    {!file ? (
                        /* Top-level Drafting-Mat Dropzone Surface — NOT wrapped in an outer card */
                        <div
                            role="button"
                            tabIndex={0}
                            aria-label="Upload a file by clicking or dragging and dropping"
                            className={`relative border-2 border-dashed rounded-xl p-10 sm:p-16 text-center transition-all duration-150 cursor-pointer panel-elevated ${
                                dragActive
                                    ? 'border-accent bg-accent-soft'
                                    : 'border-line-strong bg-surface hover:border-ink'
                            }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            onKeyDown={handleDropzoneKeyDown}
                        >
                            {/* Industrial Corner Registration Crosshairs */}
                            <span aria-hidden="true" className="absolute top-3 left-3.5 font-mono text-xs text-subtle select-none">+</span>
                            <span aria-hidden="true" className="absolute top-3 right-3.5 font-mono text-xs text-subtle select-none">+</span>
                            <span aria-hidden="true" className="absolute bottom-3 left-3.5 font-mono text-xs text-subtle select-none">+</span>
                            <span aria-hidden="true" className="absolute bottom-3 right-3.5 font-mono text-xs text-subtle select-none">+</span>

                            <h2 className="inline-flex items-center justify-center gap-2.5 text-xl sm:text-2xl font-bold text-ink mb-2">
                                <Upload className="w-5 h-5 text-accent shrink-0" />
                                <span>
                                    {dragActive
                                        ? 'Drop your file to upload'
                                        : presetFrom && presetTo
                                        ? `Drop a .${presetFrom.toUpperCase()} file to convert to .${presetTo.toUpperCase()}`
                                        : 'Drag & drop a file here'}
                                </span>
                            </h2>
                            <p className="text-sm text-muted mb-6">
                                or{' '}
                                <span className="text-accent font-semibold underline underline-offset-2">
                                    browse from your device
                                </span>
                            </p>

                            {presetFrom && presetTo && (
                                <div className="mb-6 flex items-center justify-center gap-2">
                                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-chassis text-white">
                                        .{presetFrom.toUpperCase()} → .{presetTo.toUpperCase()}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            clearPreset();
                                        }}
                                        className="text-xs font-semibold text-muted hover:text-ink underline cursor-pointer"
                                    >
                                        Clear preset
                                    </button>
                                </div>
                            )}

                            <div className="pt-5 border-t border-line max-w-md mx-auto">
                                <p className="font-mono text-xs text-subtle leading-relaxed text-pretty">
                                    .pdf · .docx · .png · .heic · .mp4 · .mp3 · .zip · .csv · .json ·{' '}
                                    <span className="font-semibold text-ink whitespace-nowrap">+64 more</span>
                                </p>
                            </div>
                        </div>
                    ) : (
                        /* Single Flat Workspace Card with Hairline Section Dividers */
                        <div className="bg-surface rounded-xl border border-line panel-elevated overflow-hidden">
                            {/* Selected File Header */}
                            <div className="p-5 sm:p-6 flex items-center gap-3.5 bg-chassis text-white">
                                <div className="shrink-0 w-10 h-10 rounded-lg bg-chassis-raised border border-chassis-line flex items-center justify-center text-accent-bright">
                                    <CurrentFileIcon className="w-5 h-5" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <h2 className="font-bold text-white truncate text-sm sm:text-base">
                                            {file.name}
                                        </h2>
                                        {fileExt && (
                                            <span className="px-2 py-0.5 text-xs font-mono font-semibold uppercase rounded bg-accent text-white shrink-0">
                                                .{fileExt}
                                            </span>
                                        )}
                                    </div>
                                    <p className="font-mono text-xs text-chassis-muted mt-0.5">
                                        {formatFileSize(file.size)} · Ready to convert
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={removeFile}
                                    title="Remove file"
                                    aria-label="Remove selected file"
                                    className="shrink-0 w-8 h-8 rounded-lg bg-chassis-raised hover:bg-danger border border-chassis-line text-chassis-muted hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Instant Client-Side File Preview & Metadata */}
                            {!isDone && <FilePreview file={file} ext={fileExt} />}

                            {/* Step 2: Output Format Grid */}
                            {!isDone && availableOptions.length > 0 && (
                                <div className="p-5 sm:p-6 border-t border-line">
                                    <div className="flex items-center justify-between mb-3.5">
                                        <h3 className="text-sm font-bold text-ink">
                                            Choose Output Format
                                        </h3>
                                        <span className="font-mono text-xs font-medium text-subtle">
                                            {availableOptions.length} compatible
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto pr-1">
                                        {availableOptions.map((option) => {
                                            const OptionIcon = option.icon;
                                            const isSelected = mode === option.value;
                                            const targetExt = option.value.split('-to-')[1] || '';
                                            const runsLocally = canConvertLocally(fileExt, targetExt);
                                            const estimated = estimateConversionTime(file, option.value);

                                            return (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    disabled={isBusy}
                                                    onClick={() => setMode(option.value)}
                                                    className={`relative p-3 rounded-lg border text-left transition-all cursor-pointer active:translate-y-px disabled:cursor-not-allowed ${
                                                        isSelected
                                                            ? 'border-chassis bg-chassis text-white btn-tactile'
                                                            : 'border-line bg-paper/50 hover:border-ink hover:bg-surface text-ink'
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-2 pr-5">
                                                        <OptionIcon
                                                            className={`w-4 h-4 shrink-0 ${
                                                                isSelected ? 'text-accent-bright' : 'text-muted'
                                                            }`}
                                                        />
                                                        <span className="font-semibold text-xs sm:text-sm truncate">
                                                            {option.label}
                                                        </span>
                                                    </div>
                                                    <p
                                                        className={`font-mono text-xs mt-1 inline-flex items-center gap-1 ${
                                                            isSelected ? 'text-chassis-muted' : 'text-subtle'
                                                        }`}
                                                    >
                                                        {runsLocally ? (
                                                            <>
                                                                <Zap className="w-3 h-3 text-accent" />
                                                                <span>Instant · Local</span>
                                                            </>
                                                        ) : (
                                                            <span>~{estimated}s</span>
                                                        )}
                                                    </p>
                                                    {isSelected && (
                                                        <div className="absolute top-3 right-3">
                                                            <CheckCircle2 className="w-4 h-4 text-accent-bright" />
                                                        </div>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Convert Action & Progress */}
                            {mode && !isDone && jobStatus !== 'FAILED' && (
                                <div className="p-5 sm:p-6 border-t border-line">
                                    {isInstantLocal && (
                                        <p className="flex items-center gap-1.5 font-mono text-xs text-success font-medium mb-3">
                                            <Zap className="w-3.5 h-3.5 shrink-0" />
                                            <span>Runs locally in your browser · 0 bytes uploaded</span>
                                        </p>
                                    )}
                                    <button
                                        type="button"
                                        onClick={handleSubmit}
                                        disabled={isBusy}
                                        className={`w-full py-3.5 rounded-lg font-semibold text-sm transition-all active:translate-y-px flex items-center justify-center gap-2 text-white cursor-pointer ${
                                            isBusy
                                                ? 'bg-subtle cursor-not-allowed'
                                                : 'bg-accent hover:bg-accent-dark btn-tactile'
                                        }`}
                                    >
                                        {jobStatus === 'UPLOADING' && (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Uploading file securely...</span>
                                            </>
                                        )}
                                        {jobStatus === 'CONVERTING' && (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>{isInstantLocal ? 'Converting locally...' : 'Converting file...'}</span>
                                            </>
                                        )}
                                        {jobStatus === 'IDLE' && (
                                            <>
                                                <span>{isInstantLocal ? 'Convert Instantly in Browser' : 'Convert File Now'}</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>

                                    {isBusy && (
                                        <div className="mt-3 w-full h-1.5 rounded-full bg-surface-subtle overflow-hidden">
                                            <div
                                                className="h-full bg-accent transition-all duration-700 ease-out"
                                                style={{ width: jobStatus === 'UPLOADING' ? '45%' : '92%' }}
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Error Section */}
                            {jobStatus === 'FAILED' && errorDetails && (
                                <div className="p-5 sm:p-6 border-t border-danger/20 bg-danger-soft flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
                                        <div>
                                            <h3 className="font-bold text-danger text-sm">
                                                {(errorDetails.error || 'Conversion Failed').replace(/[-–—;]/g, ' ')}
                                            </h3>
                                            <p className="text-ink text-xs sm:text-sm mt-1">
                                                {(errorDetails.message || '').replace(/[-–—;]/g, ' ')}
                                            </p>
                                            {errorDetails.cause && (
                                                <p className="text-muted text-xs mt-1">
                                                    {errorDetails.cause.replace(/[-–—;]/g, ' ')}
                                                </p>
                                            )}
                                            <Link
                                                to="/discover"
                                                className="inline-block mt-2 text-xs font-semibold text-danger underline hover:text-ink"
                                            >
                                                View all 73 supported formats →
                                            </Link>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={removeFile}
                                        className="text-xs font-semibold text-danger hover:text-ink px-3 py-1.5 rounded-lg bg-surface border border-danger/30 shrink-0 cursor-pointer"
                                    >
                                        Try Again
                                    </button>
                                </div>
                            )}

                            {/* Success / Download Section */}
                            {isDone && (
                                <div className="p-5 sm:p-6 border-t border-line bg-success-soft/60 space-y-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <CheckCircle2 className="w-5 h-5 text-success" />
                                            <h3 className="text-ink font-bold text-base">
                                                Your file is ready
                                            </h3>
                                        </div>
                                        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-surface border border-line text-ink">
                                            {(downloadUrl.filename || '').replace(/[-–—;]/g, '_')}
                                        </span>
                                    </div>

                                    {downloadUrl.engine === 'local' ? (
                                        <div className="flex items-center justify-between gap-3 py-3 border-y border-line text-xs">
                                            <span className="inline-flex items-center gap-2 font-semibold text-ink">
                                                <Zap className="w-4 h-4 text-accent shrink-0" />
                                                <span>
                                                    Converted locally in {downloadUrl.durationMs}ms · 0 bytes uploaded
                                                </span>
                                            </span>
                                            {downloadUrl.outputSize ? (
                                                <span className="font-mono font-semibold text-success shrink-0">
                                                    {formatFileSize(downloadUrl.inputSize)} → {formatFileSize(downloadUrl.outputSize)}
                                                </span>
                                            ) : null}
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-3.5 py-3 border-y border-line">
                                            <svg className="w-9 h-9 shrink-0 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                                                <circle
                                                    cx="18"
                                                    cy="18"
                                                    r="16"
                                                    fill="none"
                                                    className="stroke-current text-line"
                                                    strokeWidth="3.5"
                                                />
                                                <circle
                                                    cx="18"
                                                    cy="18"
                                                    r="16"
                                                    fill="none"
                                                    className="stroke-current text-success"
                                                    strokeWidth="3.5"
                                                    strokeLinecap="round"
                                                    strokeDasharray={RING_LENGTH}
                                                    strokeDashoffset={
                                                        RING_LENGTH * (1 - Math.max(0, timeLeft / DOWNLOAD_EXPIRY_SEC))
                                                    }
                                                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                                                />
                                            </svg>
                                            <div>
                                                <p className="text-ink text-xs sm:text-sm font-semibold">
                                                    Download link active for{' '}
                                                    <span className="font-mono font-bold tabular-nums text-success">
                                                        {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                                                    </span>{' '}
                                                    mins
                                                </p>
                                                <p className="text-xs text-muted mt-0.5">
                                                    Deleted automatically from our servers after 30 minutes.
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex flex-col sm:flex-row gap-2.5">
                                        <a
                                            href={downloadUrl.url}
                                            download={downloadUrl.filename}
                                            onClick={handleDownloadClick}
                                            className="flex-1 py-3 px-5 rounded-lg bg-success hover:bg-chassis text-white font-semibold text-center text-sm btn-tactile transition-colors no-underline flex items-center justify-center gap-2"
                                        >
                                            <Download className="w-4 h-4" />
                                            <span>Download Converted File</span>
                                        </a>

                                        <button
                                            type="button"
                                            onClick={removeFile}
                                            className="py-3 px-4 rounded-lg bg-surface hover:bg-surface-subtle text-ink border border-line-strong font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                                        >
                                            <RotateCcw className="w-4 h-4" />
                                            <span>Convert Another</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Session Conversion History */}
                    <ConversionHistory
                        items={history}
                        onRemove={removeHistoryItem}
                        onClear={clearHistory}
                    />
                </div>
            </div>
        </main>
    );
};

export default ConvertFile;
