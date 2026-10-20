import React, { useState, useMemo } from 'react';
import { Link } from "react-router-dom";
import { featuresData, categoryColors } from '../data/features';
import {
    Check,
    ArrowRight,
    Search,
    X,
    BookOpen,
    Layers,
    GitBranch
} from 'lucide-react';

const INITIAL_VISIBLE_FORMATS = 12;

const Features = () => {
    const [activeFeature, setActiveFeature] = useState(0);
    const [showAllFormats, setShowAllFormats] = useState(false);
    const [formatQuery, setFormatQuery] = useState('');

    const features = useMemo(() => featuresData?.features || [], []);

    const normalizedQuery = formatQuery.trim().replace(/^\./, '').toUpperCase();

    const searchMatches = useMemo(() => {
        if (!normalizedQuery) return [];
        const matches = [];
        features.forEach((feat, idx) => {
            const matchedFormats = (feat.formats || []).filter((fmt) =>
                fmt.toUpperCase().includes(normalizedQuery)
            );
            const categoryMatched = feat.category.toUpperCase().includes(normalizedQuery);
            if (matchedFormats.length > 0 || categoryMatched) {
                matches.push({
                    index: idx,
                    category: feat.category,
                    matchedFormats
                });
            }
        });
        return matches;
    }, [normalizedQuery, features]);

    const handleFormatSearch = (value) => {
        setFormatQuery(value);
        const q = value.trim().replace(/^\./, '').toUpperCase();
        if (!q) {
            setShowAllFormats(false);
            return;
        }
        const firstIdx = features.findIndex(
            (feat) =>
                feat.category.toUpperCase().includes(q) ||
                (feat.formats || []).some((fmt) => fmt.toUpperCase().includes(q))
        );
        if (firstIdx !== -1) {
            setActiveFeature(firstIdx);
            setShowAllFormats(true);
        }
    };

    const handleSelectCategory = (idx) => {
        setActiveFeature(idx);
        if (!normalizedQuery) {
            setShowAllFormats(false);
        }
    };

    if (features.length === 0) return null;

    const activeData = features[activeFeature];
    const color = categoryColors[activeData.category] || categoryColors.Documents;
    const ActiveIcon = activeData.icon;

    const allFormats = activeData.formats || [];
    const visibleFormats = showAllFormats
        ? allFormats
        : allFormats.slice(0, INITIAL_VISIBLE_FORMATS);
    const hiddenFormatCount = Math.max(0, allFormats.length - INITIAL_VISIBLE_FORMATS);

    return (
        <section
            id="feature"
            className="screen-section py-10 lg:py-8 bg-slate-50 border-t border-slate-200/80"
        >
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Row (No small icon+text pill above title) */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-1.5">
                            {featuresData.title}
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                            {featuresData.subtitle}
                        </p>
                    </div>

                    {/* Quick Format Lookup */}
                    <div className="w-full md:w-72 shrink-0">
                        <div className="relative">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                type="text"
                                value={formatQuery}
                                onChange={(e) => handleFormatSearch(e.target.value)}
                                placeholder="Quick format check (e.g. HEIC, PDF)"
                                aria-label="Search supported file formats"
                                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 shadow-2xs focus:outline-none focus:border-blue-600 transition-colors"
                            />
                            {formatQuery && (
                                <button
                                    type="button"
                                    onClick={() => handleFormatSearch('')}
                                    aria-label="Clear format search"
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>
                        {normalizedQuery && (
                            <p className="text-[11px] font-medium text-slate-500 mt-1">
                                {searchMatches.length > 0
                                    ? `Matched in ${searchMatches.map((m) => m.category).join(', ')}`
                                    : 'No exact format match'}
                            </p>
                        )}
                    </div>
                </div>

                {/* 5-Category Selector Dock with Brand Colors */}
                <div
                    role="tablist"
                    aria-label="Conversion categories"
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 p-1.5 mb-5 bg-slate-200/60 rounded-2xl border border-slate-200/90"
                >
                    {features.map((feature, index) => {
                        const IconComponent = feature.icon;
                        const isActive = activeFeature === index;
                        const catColor = categoryColors[feature.category] || categoryColors.Documents;
                        const isSearchHit =
                            normalizedQuery &&
                            searchMatches.some((m) => m.index === index);

                        return (
                            <button
                                key={feature.category}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => handleSelectCategory(index)}
                                className={`
                                    group relative flex items-center gap-3 w-full p-2.5 sm:p-3 rounded-xl text-left
                                    transition-all duration-150 cursor-pointer select-none
                                    ${index === features.length - 1 ? 'col-span-2 sm:col-span-1' : ''}
                                    ${isActive
                                        ? `${catColor.solid} shadow-sm`
                                        : 'bg-white/70 text-slate-700 hover:bg-white hover:text-slate-900'
                                    }
                                    ${isSearchHit && !isActive ? 'ring-2 ring-blue-500/40 bg-white' : ''}
                                `}
                            >
                                <div
                                    className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 transition-colors ${
                                        isActive
                                            ? 'bg-white/20 text-white'
                                            : `${catColor.soft} ${catColor.text}`
                                    }`}
                                >
                                    {IconComponent && (
                                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3
                                        className={`text-xs sm:text-sm font-bold truncate ${
                                            isActive ? 'text-white' : 'text-slate-900'
                                        }`}
                                    >
                                        {feature.category}
                                    </h3>
                                    <p
                                        className={`text-[11px] font-medium truncate ${
                                            isActive ? 'text-white/85' : 'text-slate-500'
                                        }`}
                                    >
                                        {feature.formatCount} formats · {feature.pathCount} paths
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Showcase Card */}
                <div
                    key={activeFeature}
                    role="tabpanel"
                    className="w-full bg-white rounded-2xl shadow-sm border border-slate-200/90 overflow-hidden animate-fade-in"
                >
                    {/* Top Brand Accent Bar */}
                    <div className={`h-1.5 w-full ${color.dot}`} />

                    <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Left Column (7 cols): Overview, Formats & Actions */}
                        <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between">
                            <div>
                                {/* Category Title & Metrics */}
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${color.soft} border ${color.border}`}>
                                            {ActiveIcon && (
                                                <ActiveIcon
                                                    className={`w-5 h-5 ${color.text}`}
                                                    strokeWidth={2.2}
                                                />
                                            )}
                                        </div>
                                        <div>
                                            <span className={`text-xs font-semibold ${color.text} block`}>
                                                {activeData.tagline}
                                            </span>
                                            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                                                {activeData.category}
                                            </h3>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${color.soft} ${color.text} ${color.border}`}>
                                            <Layers className="w-3.5 h-3.5" />
                                            {activeData.formatCount} Formats
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900 text-white">
                                            <GitBranch className="w-3.5 h-3.5" />
                                            {activeData.pathCount} Paths
                                        </span>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                                    {activeData.description}
                                </p>

                                {/* Supported Formats Chips */}
                                <div className="mb-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-slate-700">
                                            Supported {activeData.category} Formats
                                        </span>
                                        {allFormats.length > INITIAL_VISIBLE_FORMATS && (
                                            <button
                                                type="button"
                                                onClick={() => setShowAllFormats((prev) => !prev)}
                                                className={`text-xs font-semibold ${color.text} hover:underline cursor-pointer`}
                                            >
                                                {showAllFormats
                                                    ? 'Show fewer'
                                                    : `View all ${allFormats.length} formats`}
                                            </button>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap gap-1.5">
                                        {visibleFormats.map((fmt) => {
                                            const isMatched =
                                                normalizedQuery &&
                                                fmt.toUpperCase().includes(normalizedQuery);
                                            return (
                                                <span
                                                    key={fmt}
                                                    className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-colors ${
                                                        isMatched
                                                            ? `${color.solid} shadow-2xs`
                                                            : 'bg-slate-50 text-slate-700 border border-slate-200/90'
                                                    }`}
                                                >
                                                    .{fmt.toLowerCase()}
                                                </span>
                                            );
                                        })}

                                        {!showAllFormats && hiddenFormatCount > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => setShowAllFormats(true)}
                                                className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${color.soft} ${color.text} ${color.border} cursor-pointer`}
                                            >
                                                +{hiddenFormatCount} more
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <Link
                                        to="/convert"
                                        className={`group inline-flex items-center justify-center gap-2 px-5 py-2.5 ${color.solid} ${color.hover} rounded-xl font-semibold text-xs sm:text-sm shadow-xs transition-colors no-underline`}
                                    >
                                        <span>Convert {activeData.category} Now</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>

                                    {activeData.discoverPath && (
                                        <Link
                                            to={activeData.discoverPath}
                                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-slate-800 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl font-semibold text-xs sm:text-sm transition-colors no-underline"
                                        >
                                            <BookOpen className="w-4 h-4 text-slate-500" />
                                            <span>{activeData.category} Guide</span>
                                        </Link>
                                    )}
                                </div>

                                <Link
                                    to="/discover"
                                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 no-underline"
                                >
                                    All 73 formats & 163 paths →
                                </Link>
                            </div>
                        </div>

                        {/* Right Column (5 cols): Popular Conversion Flows & Highlights */}
                        <div className="lg:col-span-5 p-5 sm:p-7 bg-slate-50/70 border-t lg:border-t-0 lg:border-l border-slate-200/80 flex flex-col justify-between gap-6">
                            {activeData.popularConversions && (
                                <div>
                                    <div className="flex items-center justify-between mb-2.5">
                                        <h4 className="text-xs font-bold text-slate-700">
                                            Popular Conversion Flows
                                        </h4>
                                        <span className="text-[11px] text-slate-400 font-medium">
                                            Click to convert
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        {activeData.popularConversions.map((pair, idx) => (
                                            <Link
                                                key={idx}
                                                to="/convert"
                                                className="group p-3 rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-xs transition-all no-underline flex flex-col justify-between"
                                            >
                                                <div className="flex items-center justify-between gap-1 mb-1">
                                                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-900">
                                                        <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-800">
                                                            {pair.from}
                                                        </span>
                                                        <ArrowRight
                                                            className={`w-3.5 h-3.5 ${color.text} group-hover:translate-x-0.5 transition-transform`}
                                                        />
                                                        <span
                                                            className={`px-1.5 py-0.5 rounded border ${color.soft} ${color.text} ${color.border}`}
                                                        >
                                                            {pair.to}
                                                        </span>
                                                    </div>
                                                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                                                        {pair.tag}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-500 group-hover:text-slate-700">
                                                    {pair.label}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Key Capabilities Checklist */}
                            <div>
                                <h4 className="text-xs font-bold text-slate-700 mb-2.5">
                                    Why FlexiFile for {activeData.category}
                                </h4>
                                <ul className="space-y-2.5">
                                    {activeData.highlight.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <div
                                                className={`shrink-0 w-5 h-5 rounded-full ${color.solid} flex items-center justify-center mt-0.5`}
                                            >
                                                <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                            </div>
                                            <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
