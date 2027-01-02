import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    ArrowRight,
    Upload,
    ShieldCheck,
    Zap,
    Pause,
    Play,
    Radio,
    ExternalLink
} from 'lucide-react';
import { heroData } from '../data/hero';
import { useLiveStats } from '../hooks/useLiveStats';
import Button from '../../../shared/components/Button';
import FormatMotif from '../../../shared/components/FormatMotif';
import DotGrid from '../../../shared/components/reactbits/DotGrid';
import SpotlightCard from '../../../shared/components/reactbits/SpotlightCard';
import CountUp from '../../../shared/components/reactbits/CountUp';
import DecryptedText from '../../../shared/components/reactbits/DecryptedText';

const FALLBACK_MP3 =
    'https://commons.wikimedia.org/wiki/Special:FilePath/Chill_Wave_(ISRC_USUAN1600048).mp3';

const WORKBENCH_PRESETS = [
    {
        id: 'png-webp',
        channel: 'CH 01',
        from: 'png',
        to: 'webp',
        label: 'PNG → WEBP',
        category: 'images',
        mode: 'local',
        sourceExt: '.PNG',
        sourceMeta: 'UI screenshot · 3.6 MB',
        targetExt: '.WEBP',
        targetMeta: 'Web-ready · 680 KB (-81%)',
        engine: 'CANVAS API · LOCAL',
        speed: '42ms',
        note: 'Runs locally in your browser with 0 bytes uploaded',
        track: {
            title: 'Chill Wave',
            artist: 'Kevin MacLeod',
            license: 'CC BY 4.0',
            audioUrl: FALLBACK_MP3,
            sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chill_Wave_(ISRC_USUAN1600048).mp3'
        }
    },
    {
        id: 'pdf-docx',
        channel: 'CH 02',
        from: 'pdf',
        to: 'docx',
        label: 'PDF → DOCX',
        category: 'documents',
        mode: 'server',
        sourceExt: '.PDF',
        sourceMeta: 'Report document · 2.4 MB',
        targetExt: '.DOCX',
        targetMeta: 'Editable Word · 1.8 MB',
        engine: 'PDF2DOCX / PANDOC',
        speed: '~1.4s',
        note: 'Keeps paragraphs, tables, and headings editable',
        track: {
            title: 'Relaxing Piano Music',
            artist: 'Kevin MacLeod',
            license: 'CC BY 4.0',
            audioUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Relaxing_Piano_Music_(ISRC_USUAN1500075).mp3',
            sourceUrl: 'https://commons.wikimedia.org/wiki/File:Relaxing_Piano_Music_(ISRC_USUAN1500075).mp3'
        }
    },
    {
        id: 'mp4-mp3',
        channel: 'CH 03',
        from: 'mp4',
        to: 'mp3',
        label: 'MP4 → MP3',
        category: 'media',
        mode: 'server',
        sourceExt: '.MP4',
        sourceMeta: 'HD video clip · 38 MB',
        targetExt: '.MP3',
        targetMeta: '320 kbps audio · 4.6 MB',
        engine: 'FFMPEG ENGINE',
        speed: '~1.9s',
        note: 'Extracts clean stereo audio track directly',
        track: {
            title: 'Ultralounge',
            artist: 'Kevin MacLeod',
            license: 'CC BY 4.0',
            audioUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ultralounge_(ISRC_USUAN1500017).mp3',
            sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ultralounge_(ISRC_USUAN1500017).mp3'
        }
    },
    {
        id: 'csv-parquet',
        channel: 'CH 04',
        from: 'csv',
        to: 'parquet',
        label: 'CSV → PARQUET',
        category: 'data',
        mode: 'server',
        sourceExt: '.CSV',
        sourceMeta: 'Raw dataset · 64 MB',
        targetExt: '.PARQUET',
        targetMeta: 'Columnar table · 11 MB (-83%)',
        engine: 'PYARROW / PANDAS',
        speed: '~0.9s',
        note: 'Snappy-compressed columnar output for analytics',
        track: {
            title: 'Rollin at 5 (Electronic)',
            artist: 'Kevin MacLeod',
            license: 'CC BY 4.0',
            audioUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rollin_at_5_-_electronic_(ISRC_USUAN1400028).mp3',
            sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rollin_at_5_-_electronic_(ISRC_USUAN1400028).mp3'
        }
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
    const [isRadioPlaying, setIsRadioPlaying] = useState(false);
    const [audioError, setAudioError] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);
    const audioRef = useRef(null);
    const navigate = useNavigate();

    const preset = WORKBENCH_PRESETS[activePresetIdx];
    const isLocalPreset = preset.mode === 'local';

    // Sync HTML5 audio element with radio play state & active channel
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.35;

        if (!isRadioPlaying) {
            audio.pause();
            return;
        }

        setAudioError(false);
        const canPlayOgg = audio.canPlayType('audio/ogg; codecs="vorbis"') !== '';
        const targetUrl =
            preset.track.audioUrl.endsWith('.ogg') && !canPlayOgg
                ? FALLBACK_MP3
                : preset.track.audioUrl;

        if (audio.src !== targetUrl) {
            audio.src = targetUrl;
            audio.load();
        }

        audio.play().catch(() => {
            if (audio.src !== FALLBACK_MP3) {
                audio.src = FALLBACK_MP3;
                audio.load();
                audio.play().catch(() => {
                    setAudioError(true);
                    setIsRadioPlaying(false);
                });
            } else {
                setAudioError(true);
                setIsRadioPlaying(false);
            }
        });
    }, [isRadioPlaying, preset.track.audioUrl]);

    // Pause audio cleanly on unmount
    useEffect(() => {
        const audio = audioRef.current;
        return () => {
            if (audio) {
                audio.pause();
            }
        };
    }, []);

    const handleToggleRadio = () => {
        setIsRadioPlaying((prev) => !prev);
    };

    const handleSelectPreset = (idx) => {
        setActivePresetIdx(idx);
    };

    const handleTrackEnded = () => {
        // Auto-advance to the next radio channel when a track finishes
        setActivePresetIdx((prev) => (prev + 1) % WORKBENCH_PRESETS.length);
    };

    const forwardFilesToConverter = (fileList) => {
        const files = Array.from(fileList || []).filter(Boolean);
        if (files.length === 0) return;
        navigate('/convert', { state: { initialFiles: files, initialFile: files[0] } });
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
        if (e.dataTransfer.files?.length > 0) {
            forwardFilesToConverter(e.dataTransfer.files);
        }
    };

    const handleDropKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
        }
    };

    return (
        <section id="hero" className="relative overflow-hidden bg-paper border-b-2 border-line">
            {/* Hidden HTML5 Radio Audio Player */}
            <audio
                ref={audioRef}
                preload="none"
                onEnded={handleTrackEnded}
                onError={() => {
                    if (isRadioPlaying && audioRef.current && audioRef.current.src !== FALLBACK_MP3) {
                        audioRef.current.src = FALLBACK_MP3;
                        audioRef.current.play().catch(() => setIsRadioPlaying(false));
                    }
                }}
            />

            {/* Interactive ReactBits DotGrid Canvas */}
            <DotGrid />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left Column: Editorial Display Headline, CTAs & Animated CountUp Telemetry */}
                    <div className="lg:col-span-6 animate-fade-in">
                        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-ink tracking-tight leading-[1.06] text-balance mb-5">
                            Convert any file without limits or watermarks
                            <span className="text-accent">.</span>
                        </h1>

                        <p className="text-base sm:text-lg text-muted leading-relaxed text-pretty max-w-xl mb-8">
                            {heroData.description}
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                            <Button to="/convert" variant="accent" size="lg">
                                <span>Open Converter</span>
                                <ArrowRight className="w-4 h-4" />
                            </Button>

                            <Button to="/discover" variant="secondary" size="lg">
                                <span>Explore 73 Formats</span>
                            </Button>
                        </div>

                        {/* Horizontal Hairline Telemetry Strip with CountUp */}
                        <dl className="grid grid-cols-2 sm:grid-cols-4 border-t-2 border-line pt-6 gap-y-5 gap-x-6">
                            <div>
                                <dt className="font-mono text-xs font-medium text-subtle mb-1">
                                    Supported formats
                                </dt>
                                <dd className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight tabular-nums">
                                    <CountUp to={73} duration={750} />
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-xs font-medium text-subtle mb-1">
                                    Conversion paths
                                </dt>
                                <dd className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight tabular-nums">
                                    <CountUp to={163} duration={900} />
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-xs font-medium text-subtle mb-1">
                                    Files converted
                                </dt>
                                <dd className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight tabular-nums">
                                    <CountUp to={displayedCount} duration={1050} format={formatLargeNumber} />
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-xs font-medium text-subtle mb-1">
                                    Auto-delete window
                                </dt>
                                <dd className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight tabular-nums">
                                    30 min
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {/* Right Column: Light Duolingo-Aligned Showcase & Focus Radio */}
                    <div className="lg:col-span-6 animate-fade-in">
                        <SpotlightCard
                            spotlightColor="rgba(194, 65, 12, 0.08)"
                            className="bg-surface text-ink rounded-2xl border-2 border-line-strong border-b-[6px] border-b-line-strong"
                        >
                            {/* Top Showcase & Radio Header */}
                            <div className="px-5 py-3.5 bg-paper border-b-2 border-line flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <img
                                        src="/FlexiFile-Logo.png?v=2"
                                        alt=""
                                        aria-hidden="true"
                                        className="w-5 h-5 object-contain select-none pointer-events-none shrink-0"
                                    />
                                    <h2 className="font-display text-sm font-extrabold text-ink tracking-tight truncate">
                                        Hybrid Conversion Showcase
                                    </h2>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                    <span
                                        className={`hidden sm:inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2.5 py-1 rounded-xl border ${
                                            isLocalPreset
                                                ? 'bg-accent-soft text-accent border-accent/30'
                                                : 'bg-success-soft text-success border-success/30'
                                        }`}
                                    >
                                        {isLocalPreset ? (
                                            <>
                                                <Zap className="w-3.5 h-3.5" />
                                                <span>Local · 0B</span>
                                            </>
                                        ) : (
                                            <>
                                                <ShieldCheck className="w-3.5 h-3.5" />
                                                <span>TLS 1.3 · 30m</span>
                                            </>
                                        )}
                                    </span>

                                    {/* Same Play/Pause button — operates the Focus Radio */}
                                    <button
                                        type="button"
                                        onClick={handleToggleRadio}
                                        aria-pressed={isRadioPlaying}
                                        aria-label={isRadioPlaying ? 'Pause focus radio' : 'Play focus radio'}
                                        title={isRadioPlaying ? 'Pause focus radio' : 'Play focus radio'}
                                        className={`h-8 px-2.5 rounded-xl border-2 font-mono text-xs font-bold flex items-center gap-1.5 transition-all duration-100 cursor-pointer ${
                                            isRadioPlaying
                                                ? 'bg-accent text-white border-accent border-b-4 border-b-[#8c2d08] active:translate-y-[2px] active:border-b-2'
                                                : 'bg-surface text-ink border-line-strong border-b-4 border-b-line-strong hover:bg-paper active:translate-y-[2px] active:border-b-2'
                                        }`}
                                    >
                                        {isRadioPlaying ? (
                                            <>
                                                <Pause className="w-3.5 h-3.5" />
                                                <span>ON AIR</span>
                                            </>
                                        ) : (
                                            <>
                                                <Play className="w-3.5 h-3.5 ml-0.5" />
                                                <span>RADIO</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Chunky Duolingo 3D Radio Channel / Preset Switches */}
                            <div
                                role="tablist"
                                aria-label="Conversion radio channels"
                                className="p-4 bg-paper/60 border-b-2 border-line grid grid-cols-2 sm:grid-cols-4 gap-2"
                            >
                                {WORKBENCH_PRESETS.map((item, idx) => {
                                    const isActive = idx === activePresetIdx;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            onClick={() => handleSelectPreset(idx)}
                                            className={`px-2.5 py-2 rounded-xl border-2 font-mono text-xs font-bold transition-all duration-100 cursor-pointer ${
                                                isActive
                                                    ? 'bg-accent text-white border-accent border-b-4 border-b-[#8c2d08] active:translate-y-[2px] active:border-b-2'
                                                    : 'bg-surface text-ink border-line-strong border-b-4 border-b-line-strong hover:bg-paper active:translate-y-[2px] active:border-b-2'
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Visual Pipeline Stage */}
                            <div key={preset.id} className="p-6 animate-fade-in">
                                <div className="grid grid-cols-1 sm:grid-cols-11 gap-4 items-center mb-5">
                                    {/* Source Artifact */}
                                    <div className="sm:col-span-5">
                                        <div className="flex items-center gap-3 mb-2">
                                            <FormatMotif
                                                category={preset.category}
                                                className="w-14 h-9 text-ink shrink-0"
                                            />
                                            <span className="font-mono text-2xl font-bold text-ink tracking-tight">
                                                {preset.sourceExt}
                                            </span>
                                        </div>
                                        <p className="font-mono text-xs text-muted">
                                            {preset.sourceMeta}
                                        </p>
                                    </div>

                                    {/* Center Transfer Arrow */}
                                    <div className="sm:col-span-1 flex sm:flex-col items-center justify-center">
                                        <span className="w-8 h-8 rounded-full bg-accent-soft border-2 border-accent/30 text-accent flex items-center justify-center">
                                            <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </div>

                                    {/* Output Artifact */}
                                    <div className="sm:col-span-5 sm:text-right">
                                        <div className="flex sm:justify-end items-baseline gap-2 mb-1.5">
                                            <span className="font-mono text-2xl font-bold text-accent tracking-tight">
                                                {preset.targetExt}
                                            </span>
                                            <span className="font-mono text-xs font-bold text-success">
                                                {preset.speed}
                                            </span>
                                        </div>
                                        <p className="font-mono text-xs text-muted">
                                            {preset.targetMeta}
                                        </p>
                                    </div>
                                </div>

                                {/* Engine Readout + Preset CTA */}
                                <div className="pt-4 border-t-2 border-line flex flex-wrap items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <DecryptedText
                                            text={preset.engine}
                                            className="font-mono text-xs font-bold text-ink block"
                                        />
                                        <p className="text-xs text-muted mt-0.5 text-pretty">
                                            {preset.note}
                                        </p>
                                    </div>

                                    <Link
                                        to={`/convert?from=${preset.from}&to=${preset.to}`}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 btn-duo-primary text-xs no-underline shrink-0"
                                    >
                                        <span>Try Preset</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* Focus Radio Attribution & Now-Playing Strip (CC BY 4.0) */}
                            <div className="px-5 py-2.5 bg-chassis text-white border-t-2 border-chassis-line flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-2 min-w-0">
                                    <Radio
                                        className={`w-3.5 h-3.5 shrink-0 ${
                                            isRadioPlaying ? 'text-accent-bright animate-pulse' : 'text-chassis-muted'
                                        }`}
                                    />
                                    <span className="font-mono font-semibold text-accent-bright shrink-0">
                                        {preset.channel}
                                    </span>
                                    <span className="truncate text-white font-semibold">
                                        {preset.track.title}
                                    </span>
                                    <span className="text-chassis-muted truncate hidden sm:inline">
                                        by {preset.track.artist}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                    {audioError && (
                                        <span className="font-mono text-xs text-amber-300">
                                            Audio unavailable
                                        </span>
                                    )}
                                    <a
                                        href={preset.track.sourceUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 font-mono text-xs text-chassis-muted hover:text-white transition-colors no-underline"
                                        title={`Source: ${preset.track.title} by ${preset.track.artist} (${preset.track.license}) on Wikimedia Commons`}
                                    >
                                        <span>{preset.track.license} · Source</span>
                                        <ExternalLink className="w-3 h-3" />
                                    </a>
                                </div>
                            </div>

                            {/* Subtle Quick-Drop Footer Strip (Supports single or batch files) */}
                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                onChange={(e) => {
                                    if (e.target.files?.length > 0) {
                                        forwardFilesToConverter(e.target.files);
                                    }
                                }}
                                className="hidden"
                            />
                            <div
                                role="button"
                                tabIndex={0}
                                aria-label="Drop files here or press Enter to open the converter"
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                onKeyDown={handleDropKeyDown}
                                className={`px-6 py-3.5 border-t-2 border-dashed transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                                    dragActive
                                        ? 'border-accent bg-accent-soft'
                                        : 'border-line-strong bg-paper hover:bg-surface-subtle'
                                }`}
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <Upload className="w-4 h-4 text-accent shrink-0" />
                                    <span className="text-xs sm:text-sm font-bold text-ink truncate">
                                        {dragActive
                                            ? 'Release to load into converter'
                                            : 'Or drop your own files here to start right away'}
                                    </span>
                                </div>
                                <span className="font-mono text-xs font-bold text-accent shrink-0">
                                    Browse →
                                </span>
                            </div>
                        </SpotlightCard>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
