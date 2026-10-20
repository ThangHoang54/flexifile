import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw } from "lucide-react";
import { articleIndexData, featuredArticles } from "../data/articleIndexData";

const General = () => {
    const { title, subtitle } = articleIndexData;

    return (
        <div className="font-sans">
            {/* Compact Header (No small icon+text pill above title) */}
            <header className="mb-6 sm:mb-7 flex flex-col md:flex-row md:items-end justify-between gap-3">
                <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                        {title}
                    </h1>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                        {subtitle}
                    </p>
                </div>
                <Link
                    to="/convert"
                    className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold shadow-2xs transition-colors no-underline shrink-0"
                >
                    <span>Start Converting</span>
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </header>

            {/* Responsive 2x3 Grid (5 Category Cards + 1 Full-Catalog CTA Card) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {featuredArticles.map((article) => {
                    const IconComponent = article.icon;
                    return (
                        <Link
                            key={article.id}
                            to={article.link}
                            className="group h-full flex flex-col justify-between bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-150 no-underline"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-3.5">
                                    <div
                                        className={`flex items-center justify-center w-10 h-10 rounded-xl ${article.bgAccent}`}
                                    >
                                        <IconComponent className={`w-5 h-5 ${article.theme}`} />
                                    </div>
                                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                                        {article.formats.length} formats
                                    </span>
                                </div>

                                <h2 className="text-lg font-bold text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">
                                    {article.title}
                                </h2>

                                <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed line-clamp-2">
                                    {article.description}
                                </p>
                            </div>

                            <div>
                                <div className="flex flex-wrap gap-1.5 mb-3.5">
                                    {article.formats.slice(0, 6).map((format, i) => (
                                        <span
                                            key={i}
                                            className="px-2 py-0.5 text-[11px] font-mono font-medium bg-slate-50 border border-slate-200/80 text-slate-700 rounded-md"
                                        >
                                            .{format.toLowerCase()}
                                        </span>
                                    ))}
                                    {article.formats.length > 6 && (
                                        <span className="px-2 py-0.5 text-[11px] font-semibold bg-slate-100 text-slate-600 rounded-md">
                                            +{article.formats.length - 6} more
                                        </span>
                                    )}
                                </div>

                                <div className={`pt-3 border-t border-slate-100 text-xs sm:text-sm font-semibold flex items-center justify-between ${article.theme}`}>
                                    <span>Read Format Guide</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    );
                })}

                {/* 6th Grid Card: Ready to Convert CTA */}
                <div className="flex flex-col justify-between bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-sm">
                    <div>
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 text-emerald-400 mb-3.5">
                            <RefreshCw className="w-5 h-5" />
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold text-white mb-1.5">
                            Ready to Convert Your Files?
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                            Put all 73 formats and 163 conversion paths to work right in your browser: fast, private, and free.
                        </p>
                    </div>

                    <Link
                        to="/convert"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs sm:text-sm rounded-xl transition-colors no-underline"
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
