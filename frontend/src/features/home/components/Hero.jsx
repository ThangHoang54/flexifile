import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Upload, ShieldCheck } from 'lucide-react';
import { heroData } from '../data/hero';
import { useLiveStats } from '../hooks/useLiveStats';
import Button from '../../../shared/components/Button';
import FormatMotif from '../../../shared/components/FormatMotif';

const WORKBENCH_PRESETS = [
    {
        id: 'heic-jpg',
        label: 'HEIC → JPG',
        category: 'images',
        sourceExt: '.HEIC',
        sourceMeta: 'iPhone photo · 4.2 MB',
        targetExt: '.JPG',
        targetMeta: 'Universal JPEG · 1.1 MB',
        engine: 'PILLOW / LIBHEIF',
        speed: '~0.6s',
        note: 'Preserves EXIF orientation and color profile'
    },
    {
        id: 'pdf-docx',
        label: 'PDF → DOCX',
        category: 'documents',
        sourceExt: '.PDF',
        sourceMeta: 'Report document · 2.4 MB',
        targetExt: '.DOCX',
        targetMeta: 'Editable Word · 1.8 MB',
        engine: 'PDF2DOCX / PANDOC',
        speed: '~1.4s',
        note: 'Keeps paragraphs, tables, and headings editable'
    },
    {
        id: 'mp4-mp3',
        label: 'MP4 → MP3',
        category: 'media',
        sourceExt: '.MP4',
        sourceMeta: 'HD video clip · 38 MB',
        targetExt: '.MP3',
        targetMeta: '320 kbps audio · 4.6 MB',
        engine: 'FFMPEG',
        speed: '~1.9s',
        note: 'Extracts clean stereo audio track directly'
    },
    {
        id: 'csv-parquet',
        label: 'CSV → PARQUET',
        category: 'data',
        sourceExt: '.CSV',
        sourceMeta: 'Raw dataset · 64 MB',
        targetExt: '.PARQUET',
        targetMeta: 'Columnar table · 11 MB',
        engine: 'PYARROW / PANDAS',
        speed: '~0.9s',
        note: 'Snappy-compressed columnar output for analytics'
    }
];

const formatLargeNumber = (num) => {
    if (num >= 1_000_000_000_000)
        return (num / 1_000_000_000_000).toFixed(2).replace(/\.00$/, "") + "T";
    if (num >= 1_000_000_000)
        return (num / 1_000_000_000).toFixed(2).replace(/\.00$/, "") + "B";
    if (num >= 1_000_000)
        return (num / 1_000_000).toFixed(2).replace(/\.00$/, "") + "M";
    if (num >= 1_000)
        return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    return num.toLocaleString();
};

const Hero = () => {
    const { displayedCount } = useLiveStats();
    const [activePresetIdx, setActivePresetIdx] = useState(0);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const preset = WORKBENCH_PRESETS[activePresetIdx];

    const forwardFileToConverter = (selectedFile) => {
        if (!selectedFile) return;
        navigate('/convert', { state: { initialFile: selectedFile } });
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
        if (e.dataTransfer.files?.[0]) {
            forwardFileToConverter(e.dataTransfer.files[0]);
        }
    };

    const handleDropKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
        }
    };

    return (
        <section id="hero" className="relative bg-paper bg-drafting-grid border-b border-line">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left Column: Editorial Display Headline, CTAs & Telemetry Strip */}
                    <div className="lg:col-span-6 animate-fade-in">
                        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-ink tracking-tight leading-[1.05] text-balance mb-5">
                            Convert any file without limits or watermarks
                            <span className="text-accent">.</span>
                        </h1>

                        <p className="text-base sm:text-lg text-muted leading-relaxed text-pretty max-w-xl mb-8">
                            {heroData.description}
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
                            <Button to="/convert" variant="accent" size="lg">
                                <span>Open Converter</span>
                                <ArrowRight className="w-4 h-4" />
                            </Button>

                            <Button to="/discover" variant="secondary" size="lg">
                                <span>Explore 73 Formats</span>
                            </Button>
                        </div>

                        {/* Horizontal Hairline Telemetry Strip */}
                        <dl className="grid grid-cols-2 sm:grid-cols-4 border-t border-line-strong pt-6 gap-y-5 gap-x-6">
                            {heroData.stats.map((stat) => {
                                const value =
                                    stat.label === "Files converted"
                                        ? formatLargeNumber(displayedCount)
                                        : stat.number;

                                return (
                                    <div key={stat.label}>
                                        <dt className="font-mono text-xs font-medium text-subtle mb-1">
                                            {stat.label}
                                        </dt>
                                        <dd className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight tabular-nums">
                                            {value}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                    </div>

                    {/* Right Column: Interactive Dark Carbon Conversion Workbench */}
                    <div className="lg:col-span-6 animate-fade-in">
                        <div className="bg-chassis text-white rounded-xl border border-chassis-line chassis-elevated overflow-hidden">
                            {/* Top Instrument Header */}
                            <div className="px-5 py-3.5 bg-chassis-raised border-b border-chassis-line flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-accent-bright" aria-hidden="true" />
                                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                                        Conversion Workbench
                                    </h2>
                                </div>
                                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-chassis-muted">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>TLS 1.3 · 30m purge</span>
                                </span>
                            </div>

                            {/* Tactile Preset Switches */}
                            <div
                                role="tablist"
                                aria-label="Sample conversion pipelines"
                                className="grid grid-cols-2 sm:grid-cols-4 border-b border-chassis-line divide-x divide-y sm:divide-y-0 divide-chassis-line"
                            >
                                {WORKBENCH_PRESETS.map((item, idx) => {
                                    const isActive = idx === activePresetIdx;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            onClick={() => setActivePresetIdx(idx)}
                                            className={`px-3 py-2.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                                                isActive
                                                    ? 'bg-accent text-white'
                                                    : 'bg-chassis text-chassis-muted hover:text-white hover:bg-chassis-raised'
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Live Pipeline Schematic Readout */}
                            <div key={preset.id} className="p-6 animate-fade-in">
                                <div className="grid grid-cols-1 sm:grid-cols-11 gap-4 items-center mb-5">
                                    {/* Source Artifact */}
                                    <div className="sm:col-span-5">
                                        <div className="flex items-center gap-3 mb-2">
                                            <FormatMotif
                                                category={preset.category}
                                                className="w-12 h-8 text-white shrink-0"
                                                inverted
                                            />
                                            <span className="font-mono text-xl font-bold text-white tracking-tight">
                                                {preset.sourceExt}
                                            </span>
                                        </div>
                                        <p className="font-mono text-xs text-chassis-muted">
                                            {preset.sourceMeta}
                                        </p>
                                    </div>

                                    {/* Center Engine Arrow */}
                                    <div className="sm:col-span-1 flex sm:flex-col items-center justify-center gap-1 text-accent-bright">
                                        <ArrowRight className="w-5 h-5" />
                                    </div>

                                    {/* Output Artifact */}
                                    <div className="sm:col-span-5 sm:text-right">
                                        <div className="flex sm:justify-end items-baseline gap-2 mb-1.5">
                                            <span className="font-mono text-xl font-bold text-accent-bright tracking-tight">
                                                {preset.targetExt}
                                            </span>
                                            <span className="font-mono text-xs text-emerald-300">
                                                {preset.speed}
                                            </span>
                                        </div>
                                        <p className="font-mono text-xs text-chassis-muted">
                                            {preset.targetMeta}
                                        </p>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-chassis-line flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <span className="text-chassis-muted text-pretty">
                                        {preset.note}
                                    </span>
                                    <span className="font-mono font-semibold text-white shrink-0">
                                        {preset.engine}
                                    </span>
                                </div>
                            </div>

                            {/* Live Quick-Drop Strip (Hands file directly to /convert) */}
                            <input
                                ref={fileInputRef}
                                type="file"
                                onChange={(e) => {
                                    if (e.target.files?.[0]) {
                                        forwardFileToConverter(e.target.files[0]);
                                    }
                                }}
                                className="hidden"
                            />
                            <div
                                role="button"
                                tabIndex={0}
                                aria-label="Drop a file here or press Enter to open the converter with your file"
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                onKeyDown={handleDropKeyDown}
                                className={`px-6 py-4 border-t border-dashed transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                                    dragActive
                                        ? 'border-accent-bright bg-accent/20'
                                        : 'border-chassis-line bg-chassis-raised/80 hover:bg-chassis-raised'
                                }`}
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <Upload className="w-4 h-4 text-accent-bright shrink-0" />
                                    <span className="text-xs sm:text-sm font-medium text-white truncate">
                                        {dragActive
                                            ? 'Release to load into converter'
                                            : 'Drop any file here to convert immediately'}
                                    </span>
                                </div>
                                <span className="font-mono text-xs font-semibold text-accent-bright shrink-0">
                                    Browse →
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
