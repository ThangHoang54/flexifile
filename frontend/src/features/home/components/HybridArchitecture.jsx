import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Server, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import SpotlightCard from '../../../shared/components/reactbits/SpotlightCard';

const localPoints = [
    '0 bytes uploaded to any server',
    'Instant PNG, JPG, WebP, BMP, and SVG image conversions',
    'CSV, TSV, JSON, and NDJSON conversions in milliseconds',
    'Optional JPEG/WebP quality and max-width resize controls'
];

const serverPoints = [
    'Handles heavy formats browsers cannot decode natively',
    'PDF, DOCX, EPUB, DSLR RAW, FFmpeg media, RAR/7Z, and Parquet',
    'Encrypted in transit over TLS 1.3 with no database storage',
    'Temporary files deleted automatically after 30 minutes'
];

const HybridArchitecture = () => {
    return (
        <section className="bg-paper border-t border-line py-14 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-2">
                            Hybrid conversion architecture<span className="text-accent">.</span>
                        </h2>
                        <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed text-pretty">
                            FlexiFile picks the fastest safe path automatically: instant local execution in your browser for lightweight files, and isolated open-source Python workers for heavy formats.
                        </p>
                    </div>

                    <Link
                        to="/security"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark no-underline shrink-0"
                    >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Read security details</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left: Dark Carbon In-Browser Local Engine */}
                    <SpotlightCard className="bg-chassis text-white rounded-xl border border-chassis-line chassis-elevated p-6 sm:p-8">
                        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-chassis-line">
                            <div className="flex items-center gap-2.5">
                                <Zap className="w-5 h-5 text-accent-bright shrink-0" />
                                <h3 className="text-xl font-bold text-white">
                                    Local Browser Engine
                                </h3>
                            </div>
                            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-accent text-white">
                                0B UPLOAD
                            </span>
                        </div>

                        <p className="text-sm text-chassis-muted leading-relaxed text-pretty mb-5">
                            Supported image and structured data conversions run directly inside your tab using the Canvas API and JavaScript parsers. Your files never leave your machine.
                        </p>

                        <ul className="space-y-2.5">
                            {localPoints.map((point) => (
                                <li key={point} className="flex items-start gap-2.5 text-sm text-white/90">
                                    <Check className="w-4 h-4 text-accent-bright shrink-0 mt-0.5" strokeWidth={2.5} />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </SpotlightCard>

                    {/* Right: Ephemeral Python Server Engine */}
                    <div className="bg-surface text-ink rounded-xl border border-line panel-elevated p-6 sm:p-8">
                        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-line">
                            <div className="flex items-center gap-2.5">
                                <Server className="w-5 h-5 text-ink shrink-0" />
                                <h3 className="text-xl font-bold text-ink">
                                    Ephemeral Server Engine
                                </h3>
                            </div>
                            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-paper border border-line text-ink">
                                30-MIN PURGE
                            </span>
                        </div>

                        <p className="text-sm text-muted leading-relaxed text-pretty mb-5">
                            For complex document, video, camera RAW, archive, and columnar datasets, files stream over TLS 1.3 to open-source engines and are wiped 30 minutes later.
                        </p>

                        <ul className="space-y-2.5">
                            {serverPoints.map((point) => (
                                <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                                    <Check className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={2.5} />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HybridArchitecture;
