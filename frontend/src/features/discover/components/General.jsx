import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { articleIndexData, featuredArticles } from "../data/articleIndexData";
import Button from "../../../shared/components/Button";
import FormatMotif from "../../../shared/components/FormatMotif";

const General = () => {
    const { title, subtitle } = articleIndexData;

    return (
        <div>
            {/* Editorial Header */}
            <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-line-strong">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight text-balance">
                        {title}
                        <span className="text-accent">.</span>
                    </h1>
                    <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl leading-relaxed text-pretty">
                        {subtitle}
                    </p>
                </div>
                <Button to="/convert" variant="accent" size="md" className="self-start md:self-auto shrink-0">
                    <span>Start Converting</span>
                    <ArrowRight className="w-4 h-4" />
                </Button>
            </header>

            {/* 3-Column Directory Grid with Bespoke Industrial FormatMotif Headers */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {featuredArticles.map((article) => (
                    <Link
                        key={article.id}
                        to={article.link}
                        className="group h-full flex flex-col justify-between bg-surface border border-line rounded-xl p-6 hover:border-ink panel-elevated transition-all duration-150 no-underline"
                    >
                        <div>
                            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-line">
                                <FormatMotif
                                    category={article.id}
                                    className="w-14 h-9 text-ink shrink-0"
                                />
                                <span className="font-mono text-xs font-semibold text-muted bg-paper border border-line px-2 py-0.5 rounded">
                                    {article.index} · {article.formats.length} formats
                                </span>
                            </div>

                            <h2 className="text-lg font-bold text-ink group-hover:text-accent transition-colors mb-2">
                                {article.title}
                            </h2>

                            <p className="text-sm text-muted mb-5 leading-relaxed text-pretty">
                                {article.description}
                            </p>
                        </div>

                        <div>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {article.formats.slice(0, 6).map((format) => (
                                    <span
                                        key={format}
                                        className="px-2 py-0.5 text-xs font-mono font-medium bg-paper border border-line text-ink rounded"
                                    >
                                        .{format.toLowerCase()}
                                    </span>
                                ))}
                                {article.formats.length > 6 && (
                                    <span className="px-2 py-0.5 text-xs font-mono font-semibold text-muted">
                                        +{article.formats.length - 6}
                                    </span>
                                )}
                            </div>

                            <div className="pt-3.5 border-t border-line text-xs font-semibold text-accent group-hover:text-accent-dark flex items-center justify-between">
                                <span>Read Format Guide</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                        </div>
                    </Link>
                ))}

                {/* 6th Grid Card: Dark Carbon Converter Panel */}
                <div className="flex flex-col justify-between bg-chassis text-white rounded-xl p-6 border border-chassis-line chassis-elevated">
                    <div>
                        <h2 className="text-xl font-bold text-white mb-2">
                            Ready to Convert Your Files?
                        </h2>
                        <p className="text-sm text-chassis-muted leading-relaxed text-pretty mb-6">
                            Convert any of the 73 supported formats directly in your browser. No sign-up or watermarks.
                        </p>
                    </div>

                    <Link
                        to="/convert"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-dark text-white font-semibold text-sm rounded-lg btn-tactile transition-colors no-underline"
                    >
                        <span>Open File Converter</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default General;
