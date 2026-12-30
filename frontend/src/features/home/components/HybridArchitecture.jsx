import React from 'react';
import { ArrowRight, Check, Zap, Server, ShieldCheck, Github } from 'lucide-react';
import Button from '../../../shared/components/Button';

const STORY_BEATS = [
    {
        id: 'local-engine',
        title: 'Instant local conversion for images and data.',
        body: 'Common image and structured data conversions run directly inside your browser tab using the Canvas API and JavaScript parsers. Nothing leaves your computer, and results finish in milliseconds.',
        bullets: [
            'PNG, JPG, WebP, BMP, and SVG conversion with quality and max-width controls',
            'CSV, TSV, JSON, and NDJSON conversion with zero upload wait',
            'Drop an entire batch of files and convert them together'
        ],
        ctaLabel: 'Try PNG → WEBP',
        ctaTo: '/convert?from=png&to=webp',
        image: 'https://images.pexels.com/photos/8369211/pexels-photo-8369211.jpeg?auto=compress&cs=tinysrgb&w=960',
        imageAlt: 'Minimalist studio desk with camera and laptop for image workflows',
        telemetryLeft: 'PNG → WEBP · 42ms',
        telemetryRight: '0B UPLOADED',
        Icon: Zap,
        reverse: false
    },
    {
        id: 'heavy-engine',
        title: 'Heavy media, RAW photos, and documents handled cleanly.',
        body: 'When a format requires real desktop codecs or document parsers, FlexiFile routes it over TLS 1.3 to isolated open-source Python workers running FFmpeg, Pandoc, LibreOffice, and PyArrow.',
        bullets: [
            'Convert PDF, DOCX, PPTX, EPUB, and Markdown while preserving layout',
            'Decode DSLR camera RAW (CR2, NEF, ARW, DNG) and Adobe PSD files',
            'Extract audio from video, transcode containers, and repackage RAR or 7Z'
        ],
        ctaLabel: 'Try PDF → DOCX',
        ctaTo: '/convert?from=pdf&to=docx',
        image: 'https://images.pexels.com/photos/16466795/pexels-photo-16466795.jpeg?auto=compress&cs=tinysrgb&w=960',
        imageAlt: 'Close-up of tactile studio audio mixer dials for media processing',
        telemetryLeft: 'MP4 → MP3 · FFMPEG',
        telemetryRight: 'TLS 1.3 WORKER',
        Icon: Server,
        reverse: true
    },
    {
        id: 'privacy-open',
        title: 'Deleted after 30 minutes. Open source by default.',
        body: 'Files processed on the server live on ephemeral disk only long enough for you to download them. There is no account wall, no file database, and the entire codebase is public on GitHub.',
        bullets: [
            'Automated cleanup purges original and converted files at 30 minutes',
            'No watermarks, no ad trackers, and no sign-up gates',
            'Inspect every conversion handler directly in the repository'
        ],
        ctaLabel: 'Read Security Details',
        ctaTo: '/security',
        secondaryHref: 'https://github.com/ThangHoang54/FlexiFile',
        secondaryLabel: 'View on GitHub',
        image: 'https://images.pexels.com/photos/4065748/pexels-photo-4065748.jpeg?auto=compress&cs=tinysrgb&w=960',
        imageAlt: 'Clean minimalist backlit laptop workspace representing open-source engineering',
        telemetryLeft: 'AUTO-PURGE · 30:00',
        telemetryRight: 'ZERO RETENTION',
        Icon: ShieldCheck,
        reverse: false
    }
];

const HybridArchitecture = () => {
    return (
        <section className="bg-surface border-t border-line py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="max-w-2xl mb-14 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight text-balance mb-3">
                        Built for speed in the browser and power on the server<span className="text-accent">.</span>
                    </h2>
                    <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty">
                        FlexiFile chooses the right engine for every file automatically so lightweight tasks stay local and complex formats finish reliably.
                    </p>
                </div>

                {/* 3 Alternating Editorial Story Beats */}
                <div className="space-y-16 sm:space-y-24">
                    {STORY_BEATS.map((beat) => {
                        const TelemetryIcon = beat.Icon;
                        return (
                            <div
                                key={beat.id}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                            >
                                {/* Editorial Photography Frame */}
                                <div
                                    className={`lg:col-span-6 ${
                                        beat.reverse ? 'lg:order-2' : 'lg:order-1'
                                    }`}
                                >
                                    <figure className="group rounded-xl overflow-hidden border border-line bg-chassis panel-elevated">
                                        <div className="aspect-[16/10] w-full overflow-hidden bg-chassis-raised">
                                            <img
                                                src={beat.image}
                                                alt={beat.imageAlt}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover grayscale-[35%] contrast-[1.06] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-500 ease-out"
                                            />
                                        </div>
                                        <figcaption className="px-4 py-3 bg-chassis border-t border-chassis-line flex items-center justify-between gap-3 font-mono text-xs">
                                            <span className="inline-flex items-center gap-2 text-white font-semibold truncate">
                                                <TelemetryIcon className="w-3.5 h-3.5 text-accent-bright shrink-0" />
                                                <span className="truncate">{beat.telemetryLeft}</span>
                                            </span>
                                            <span className="text-chassis-muted shrink-0">
                                                {beat.telemetryRight}
                                            </span>
                                        </figcaption>
                                    </figure>
                                </div>

                                {/* Story Copy & Action */}
                                <div
                                    className={`lg:col-span-6 ${
                                        beat.reverse ? 'lg:order-1' : 'lg:order-2'
                                    }`}
                                >
                                    <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-snug text-balance mb-3.5">
                                        {beat.title}
                                    </h3>

                                    <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty mb-5">
                                        {beat.body}
                                    </p>

                                    <ul className="space-y-2.5 mb-7">
                                        {beat.bullets.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm text-ink leading-snug"
                                            >
                                                <Check
                                                    className="w-4 h-4 text-accent shrink-0 mt-0.5"
                                                    strokeWidth={2.5}
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <Button to={beat.ctaTo} variant="primary" size="md">
                                            <span>{beat.ctaLabel}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Button>

                                        {beat.secondaryHref && (
                                            <a
                                                href={beat.secondaryHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-line-strong hover:border-ink text-sm font-semibold text-ink transition-colors no-underline"
                                            >
                                                <Github className="w-4 h-4" />
                                                <span>{beat.secondaryLabel}</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HybridArchitecture;
