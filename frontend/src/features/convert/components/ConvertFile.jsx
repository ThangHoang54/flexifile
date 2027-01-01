import React, { useEffect, useMemo, useState } from 'react';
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
    Zap,
    Plus,
    SlidersHorizontal
} from 'lucide-react';
import { useConversionJob } from '../hooks/useConversionJob';
import { getFileExtension } from '../utils/getFileExtension';
import { getFileIcon } from '../utils/getFileIcon';
import { estimateConversionTime } from '../utils/estimateConversionTime';
import { canConvertLocally, isLocalImageTarget } from '../utils/localConverter';
import FilePreview from './FilePreview';
import ConversionHistory from './ConversionHistory';
import Toast from '../../../shared/components/Toast';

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

const formatSizeDelta = (inputSize, outputSize) => {
    if (!inputSize || !outputSize) return null;
    const pct = Math.round(((outputSize - inputSize) / inputSize) * 100);
    if (pct === 0) return '0%';
    return pct < 0 ? `${pct}%` : `+${pct}%`;
};

const ConvertFile = ({
    initialFrom = '',
    initialTo = '',
    heading = null,
    subtitle = null,
    embedded = false,
} = {}) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [presetCleared, setPresetCleared] = useState(false);

    useEffect(() => {
        setPresetCleared(false);
    }, [initialFrom, initialTo]);

    const queryFrom = (searchParams.get('from') || '').toLowerCase().replace(/^\./, '');
    const queryTo = (searchParams.get('to') || '').toLowerCase().replace(/^\./, '');
    const presetFrom = queryFrom || (presetCleared ? '' : (initialFrom || '').toLowerCase().replace(/^\./, ''));
    const presetTo = queryTo || (presetCleared ? '' : (initialTo || '').toLowerCase().replace(/^\./, ''));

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
        imageQuality,
        setImageQuality,
        imageMaxWidth,
        setImageMaxWidth,
        queue,
        isBatchMode,
        isBatchRunning,
        handleFilesSelection,
        updateQueueItemMode,
        applyTargetToAll,
        removeQueueItem,
        clearQueue,
        runBatchConvert,
        toast,
        showToast,
        dismissToast,
        fileInputRef,
        addMoreInputRef,
        handleDrag,
        handleDrop,
        removeFile,
        handleSubmit,
        handleDownloadClick,
        MAX_FILE_SIZE_MB
    } = useConversionJob({ defaultTarget: presetTo });

    // Accept single or multiple files dropped on Hero Workbench or Universal Drop overlay
    useEffect(() => {
        const incomingFiles = location.state?.initialFiles;
        const incomingFile = location.state?.initialFile;
        if (incomingFiles && incomingFiles.length > 0) {
            handleFilesSelection(incomingFiles);
            showToast(
                incomingFiles.length > 1
                    ? `Loaded ${incomingFiles.length} files into Batch Queue.`
                    : `Loaded ${incomingFiles[0].name} into converter.`,
                'info',
                3200
            );
            navigate(`${location.pathname}${location.search}`, { replace: true, state: null });
        } else if (incomingFile) {
            handleFilesSelection([incomingFile]);
            showToast(`Loaded ${incomingFile.name} into converter.`, 'info', 3200);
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
        setPresetCleared(true);
        if (searchParams.toString()) {
            setSearchParams({}, { replace: true });
        }
    };

    const fileExt = file ? getFileExtension(file.name) : '';
    const CurrentFileIcon = file ? getFileIcon(fileExt) : Upload;
    const selectedTargetExt = mode ? mode.split('-to-')[1] || '' : '';
    const isInstantLocal = Boolean(file && mode && canConvertLocally(fileExt, selectedTargetExt));
    const showImageTuning = Boolean(file && mode && isLocalImageTarget(fileExt, selectedTargetExt));

    const isBusy = jobStatus === 'UPLOADING' || jobStatus === 'CONVERTING';
    const isDone = jobStatus === 'COMPLETED' && downloadUrl && timeLeft > 0;

    // Shared target formats across the batch queue for "Apply to all"
    const sharedBatchTargets = useMemo(() => {
        if (queue.length < 2) return [];
        const counts = new Map();
        queue.forEach((item) => {
            const seen = new Set();
            item.options.forEach((opt) => {
                const dst = (opt.value.split('-to-')[1] || '').toLowerCase();
                if (dst && !seen.has(dst)) {
                    seen.add(dst);
                    counts.set(dst, (counts.get(dst) || 0) + 1);
                }
            });
        });
        return Array.from(counts.entries())
            .filter(([, count]) => count >= 2)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([ext]) => ext);
    }, [queue]);

    const pendingBatchCount = queue.filter((item) => item.status !== 'COMPLETED').length;
    const hasAnyFiles = Boolean(file) || isBatchMode;
    const currentStep = !hasAnyFiles
        ? 1
        : isDone || (isBatchMode && pendingBatchCount === 0)
        ? 3
        : mode || isBatchMode
        ? 3
        : 2;

    const steps = [
        {
            num: 1,
            code: '01',
            label: 'Upload one or more files',
            desc: 'Drag and drop or browse from your device'
        },
        {
            num: 2,
            code: '02',
            label: 'Choose output format',
            desc: 'Pick compatible targets or apply to an entire batch'
        },
        {
            num: 3,
            code: '03',
            label: 'Convert & download',
            desc: 'Instant in-browser for images/data, or 30-min server links'
        }
    ];

    const handleDropzoneKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
        }
    };

    const sizeDelta =
        downloadUrl?.engine === 'local'
            ? formatSizeDelta(downloadUrl.inputSize, downloadUrl.outputSize)
            : null;

    const WrapperTag = embedded ? 'section' : 'main';

    return (
        <WrapperTag className="screen-section bg-paper bg-drafting-grid py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start animate-fade-in">
                {/* Left Column: Heading, Tactile Step Switches & Dark Privacy Readout */}
                <div className="lg:col-span-5">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight leading-[1.06] text-balance mb-3">
                        {heading || 'Convert your files in seconds'}
                        <span className="text-accent">.</span>
                    </h1>
                    <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty mb-7">
                        {subtitle || 'Drop one file or an entire batch, pick target formats, and download the results. No account or watermarks.'}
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
                    <div className="bg-chassis text-white rounded-2xl border-2 border-chassis-line border-b-[5px] border-b-black p-4 space-y-2.5">
                        <div className="flex items-center gap-2.5 text-xs text-chassis-muted">
                            <HardDrive className="w-4 h-4 text-accent-bright shrink-0" />
                            <span>Up to {MAX_FILE_SIZE_MB} MB per file · single or batch queue</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs text-chassis-muted">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>Local browser conversion or TLS 1.3 encrypted transfer</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-xs text-chassis-muted">
                            <Clock className="w-4 h-4 text-accent-bright shrink-0" />
                            <span>Server files deleted automatically after 30 minutes</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Flat Tactile Converter Workspace (Zero nested cards) */}
                <div className="lg:col-span-7">
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept={presetFrom ? `.${presetFrom}` : undefined}
                        onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                                handleFilesSelection(e.target.files);
                            }
                        }}
                        className="hidden"
                    />
                    <input
                        ref={addMoreInputRef}
                        type="file"
                        multiple
                        onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                                handleFilesSelection(e.target.files, { append: true });
                            }
                        }}
                        className="hidden"
                    />

                    {!hasAnyFiles ? (
                        /* Top-level Drafting-Mat Dropzone Surface — NOT wrapped in an outer card */
                        <div
                            role="button"
                            tabIndex={0}
                            aria-label="Upload one or more files by clicking or dragging and dropping"
                            className={`relative border-2 border-dashed rounded-2xl p-10 sm:p-16 text-center transition-all duration-150 cursor-pointer ${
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
                                        ? 'Drop files to upload'
                                        : presetFrom && presetTo
                                        ? `Drop .${presetFrom.toUpperCase()} files to convert to .${presetTo.toUpperCase()}`
                                        : presetFrom
                                        ? `Drop .${presetFrom.toUpperCase()} files to convert`
                                        : 'Drag & drop files here'}
                                </span>
                            </h2>
                            <p className="text-sm text-muted mb-6">
                                or{' '}
                                <span className="text-accent font-semibold underline underline-offset-2">
                                    browse from your device
                                </span>{' '}
                                (single file or batch)
                            </p>

                            {presetFrom && (
                                <div className="mb-6 flex items-center justify-center gap-2">
                                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-chassis text-white">
                                        {presetTo
                                            ? `.${presetFrom.toUpperCase()} → .${presetTo.toUpperCase()}`
                                            : `Filter: .${presetFrom.toUpperCase()}`}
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
                    ) : isBatchMode ? (
                        /* Multi-File Batch Queue Workspace */
                        <div className="bg-surface rounded-2xl border-2 border-line border-b-[5px] border-b-line-strong overflow-hidden">
                            <div className="px-5 py-4 bg-chassis text-white flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="font-bold text-base text-white">
                                        Batch Queue ({queue.length} files)
                                    </h2>
                                    <p className="font-mono text-xs text-chassis-muted mt-0.5">
                                        {pendingBatchCount === 0
                                            ? 'All files converted'
                                            : `${pendingBatchCount} ready to convert`}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        disabled={isBatchRunning}
                                        onClick={() => addMoreInputRef.current?.click()}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-chassis-raised hover:bg-white/15 border border-chassis-line text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-50"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>Add files</span>
                                    </button>
                                    <button
                                        type="button"
                                        disabled={isBatchRunning}
                                        onClick={clearQueue}
                                        className="px-3 py-1.5 rounded-lg bg-chassis-raised hover:bg-danger border border-chassis-line text-xs font-semibold text-chassis-muted hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                                    >
                                        Clear
                                    </button>
                                </div>
                            </div>

                            {/* Apply-to-All Bar */}
                            {sharedBatchTargets.length > 0 && pendingBatchCount > 0 && (
                                <div className="px-5 py-3 bg-paper border-b border-line flex flex-wrap items-center gap-2">
                                    <span className="font-mono text-xs font-semibold text-subtle">
                                        Apply to all:
                                    </span>
                                    {sharedBatchTargets.map((ext) => (
                                        <button
                                            key={ext}
                                            type="button"
                                            disabled={isBatchRunning}
                                            onClick={() => applyTargetToAll(ext)}
                                            className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-surface border border-line-strong hover:border-ink text-ink transition-colors cursor-pointer disabled:opacity-50"
                                        >
                                            → .{ext.toUpperCase()}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Queue Rows */}
                            <ul className="divide-y divide-line max-h-96 overflow-y-auto">
                                {queue.map((item) => {
                                    const targetExt = item.mode ? item.mode.split('-to-')[1] || '' : '';
                                    const isLocal = canConvertLocally(item.ext, targetExt);
                                    return (
                                        <li
                                            key={item.id}
                                            className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                        >
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold text-sm text-ink truncate">
                                                        {item.file.name}
                                                    </span>
                                                    <span className="font-mono text-xs text-subtle shrink-0">
                                                        {formatFileSize(item.file.size)}
                                                    </span>
                                                </div>

                                                {item.status === 'FAILED' && (
                                                    <p className="text-xs text-danger font-medium mt-1">
                                                        {item.error}
                                                    </p>
                                                )}

                                                {item.status === 'COMPLETED' && item.result && (
                                                    <p className="font-mono text-xs text-success font-medium mt-1">
                                                        {item.result.engine === 'local'
                                                            ? `Local (${item.result.durationMs}ms) · ${formatFileSize(item.result.outputSize)}`
                                                            : 'Server conversion ready'}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-2 shrink-0">
                                                {item.status === 'COMPLETED' && item.result ? (
                                                    <a
                                                        href={item.result.url}
                                                        download={item.result.filename}
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success hover:bg-chassis text-white text-xs font-semibold transition-colors no-underline"
                                                    >
                                                        <Download className="w-3.5 h-3.5" />
                                                        <span>Download</span>
                                                    </a>
                                                ) : item.status === 'CONVERTING' ? (
                                                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent px-2.5 py-1.5">
                                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                        <span>Working...</span>
                                                    </span>
                                                ) : (
                                                    <>
                                                        {isLocal && (
                                                            <span
                                                                title="Converts locally in browser"
                                                                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-success"
                                                            >
                                                                <Zap className="w-3.5 h-3.5" />
                                                            </span>
                                                        )}
                                                        <label htmlFor={`queue-mode-${item.id}`} className="sr-only">
                                                            Output format for {item.file.name}
                                                        </label>
                                                        <select
                                                            id={`queue-mode-${item.id}`}
                                                            value={item.mode}
                                                            disabled={isBatchRunning}
                                                            onChange={(e) => updateQueueItemMode(item.id, e.target.value)}
                                                            className="font-mono text-xs font-semibold bg-paper border border-line-strong rounded-lg px-2.5 py-1.5 text-ink focus:border-ink cursor-pointer"
                                                        >
                                                            {item.options.map((opt) => (
                                                                <option key={opt.value} value={opt.value}>
                                                                    {opt.label}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </>
                                                )}

                                                <button
                                                    type="button"
                                                    disabled={isBatchRunning}
                                                    onClick={() => removeQueueItem(item.id)}
                                                    aria-label={`Remove ${item.file.name}`}
                                                    className="p-1.5 rounded-lg text-subtle hover:text-danger hover:bg-danger-soft transition-colors cursor-pointer disabled:opacity-40"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>

                            {/* Sticky-on-Mobile Batch Convert Footer */}
                            {pendingBatchCount > 0 && (
                                <div className="sticky bottom-0 z-20 sm:static p-5 border-t border-line bg-surface">
                                    <button
                                        type="button"
                                        disabled={isBatchRunning}
                                        onClick={runBatchConvert}
                                        className={`w-full py-3.5 text-sm flex items-center justify-center gap-2 cursor-pointer ${
                                            isBatchRunning
                                                ? 'rounded-2xl bg-subtle text-white font-extrabold uppercase tracking-wide cursor-not-allowed'
                                                : 'btn-duo-accent'
                                        }`}
                                    >
                                        {isBatchRunning ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Converting batch...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>
                                                    Convert All ({pendingBatchCount}{' '}
                                                    {pendingBatchCount === 1 ? 'file' : 'files'})
                                                </span>
                                                <ArrowRight className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Single Flat Workspace Card with Hairline Section Dividers */
                        <div className="bg-surface rounded-2xl border-2 border-line border-b-[5px] border-b-line-strong overflow-hidden">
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

                                {!isDone && !isBusy && (
                                    <button
                                        type="button"
                                        onClick={() => addMoreInputRef.current?.click()}
                                        title="Add more files for batch conversion"
                                        className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-chassis-raised hover:bg-white/15 border border-chassis-line text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>Add more</span>
                                    </button>
                                )}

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
                                                    className={`relative p-3 rounded-2xl border-2 text-left transition-all duration-100 cursor-pointer disabled:cursor-not-allowed ${
                                                        isSelected
                                                            ? 'border-chassis bg-chassis text-white border-b-[5px] border-b-black active:translate-y-[3px] active:border-b-2'
                                                            : 'border-line-strong bg-surface hover:bg-paper text-ink border-b-[5px] border-b-line-strong active:translate-y-[3px] active:border-b-2'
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
                                                                <Zap className="w-3 h-3 text-accent-bright" />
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

                            {/* Local Image Quality & Max Width Controls */}
                            {!isDone && showImageTuning && (
                                <div className="px-5 sm:px-6 py-4 border-t border-line bg-paper/60 space-y-3">
                                    <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-ink">
                                        <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
                                        <span>Image Output Controls</span>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                                        {selectedTargetExt !== 'png' && (
                                            <div>
                                                <div className="flex items-center justify-between text-xs mb-1.5">
                                                    <label htmlFor="image-quality-slider" className="font-medium text-muted">
                                                        Quality
                                                    </label>
                                                    <span className="font-mono font-bold text-ink tabular-nums">
                                                        {Math.round(imageQuality * 100)}%
                                                    </span>
                                                </div>
                                                <input
                                                    id="image-quality-slider"
                                                    type="range"
                                                    min="0.6"
                                                    max="1"
                                                    step="0.02"
                                                    value={imageQuality}
                                                    onChange={(e) => setImageQuality(parseFloat(e.target.value))}
                                                    className="w-full accent-accent cursor-pointer"
                                                />
                                            </div>
                                        )}

                                        <div>
                                            <label
                                                htmlFor="image-max-width"
                                                className="block text-xs font-medium text-muted mb-1"
                                            >
                                                Max width in px (optional)
                                            </label>
                                            <input
                                                id="image-max-width"
                                                type="number"
                                                min="64"
                                                max="8000"
                                                step="1"
                                                value={imageMaxWidth}
                                                onChange={(e) => setImageMaxWidth(e.target.value)}
                                                placeholder="Keep original width"
                                                className="w-full px-3.5 py-2 rounded-2xl bg-surface border-2 border-line-strong text-xs font-mono font-semibold text-ink placeholder:text-subtle focus:border-accent"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Sticky-on-Mobile Convert Action & Progress */}
                            {mode && !isDone && jobStatus !== 'FAILED' && (
                                <div className="sticky bottom-0 z-20 sm:static p-5 sm:p-6 border-t border-line bg-surface">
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
                                        className={`w-full py-3.5 text-sm flex items-center justify-center gap-2 cursor-pointer ${
                                            isBusy
                                                ? 'rounded-2xl bg-subtle text-white font-extrabold uppercase tracking-wide cursor-not-allowed'
                                                : 'btn-duo-accent'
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
                                        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-line text-xs">
                                            <span className="inline-flex items-center gap-2 font-semibold text-ink">
                                                <Zap className="w-4 h-4 text-accent shrink-0" />
                                                <span>
                                                    Converted locally in {downloadUrl.durationMs}ms · 0 bytes uploaded
                                                    {downloadUrl.width && downloadUrl.height
                                                        ? ` · ${downloadUrl.width}×${downloadUrl.height}`
                                                        : ''}
                                                </span>
                                            </span>
                                            {downloadUrl.outputSize ? (
                                                <span className="font-mono font-semibold text-success shrink-0">
                                                    {formatFileSize(downloadUrl.inputSize)} → {formatFileSize(downloadUrl.outputSize)}
                                                    {sizeDelta ? ` (${sizeDelta})` : ''}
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

                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <a
                                            href={downloadUrl.url}
                                            download={downloadUrl.filename}
                                            onClick={handleDownloadClick}
                                            className="flex-1 py-3 px-5 btn-duo-success text-center text-sm no-underline flex items-center justify-center gap-2"
                                        >
                                            <Download className="w-4 h-4" />
                                            <span>Download Converted File</span>
                                        </a>

                                        <button
                                            type="button"
                                            onClick={removeFile}
                                            className="py-3 px-5 btn-duo-secondary text-sm flex items-center justify-center gap-2 cursor-pointer"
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

            <Toast toast={toast} onDismiss={dismissToast} />
        </WrapperTag>
    );
};

export default ConvertFile;
