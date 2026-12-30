import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { featuresData } from '../data/features';
import { Check, ArrowRight, Search, X, BookOpen } from 'lucide-react';
import Button from '../../../shared/components/Button';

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
    const allFormats = activeData.formats || [];
    const visibleFormats = showAllFormats
        ? allFormats
        : allFormats.slice(0, INITIAL_VISIBLE_FORMATS);
    const hiddenFormatCount = Math.max(0, allFormats.length - INITIAL_VISIBLE_FORMATS);

    return (
        <section id="feature" className="bg-paper py-14 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header & Format Search Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink mb-2">
                            {featuresData.title}
                        </h2>
                        <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed text-pretty">
                            {featuresData.subtitle}
                        </p>
                    </div>

                    {/* Quick Format Lookup */}
                    <div className="w-full md:w-80 shrink-0">
                        <label htmlFor="quick-format-search" className="sr-only">
                            Search supported file formats
                        </label>
                        <div className="relative">
                            <Search className="w-4 h-4 text-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                id="quick-format-search"
                                type="text"
                                value={formatQuery}
                                onChange={(e) => handleFormatSearch(e.target.value)}
                                placeholder="Check a format (e.g. HEIC, PDF)"
                                className="w-full pl-10 pr-9 py-2.5 bg-surface border border-line-strong rounded-lg text-sm text-ink placeholder:text-subtle focus:border-ink transition-colors"
                            />
                            {formatQuery && (
                                <button
                                    type="button"
                                    onClick={() => handleFormatSearch('')}
                                    aria-label="Clear format search"
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-subtle hover:text-ink rounded cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        {normalizedQuery && (
                            <p className="text-xs font-medium text-muted mt-1.5">
                                {searchMatches.length > 0
                                    ? `Matched in ${searchMatches.map((m) => m.category).join(', ')}`
                                    : 'No exact format match found'}
                            </p>
                        )}
                    </div>
                </div>

                {/* Swiss Underline Category Tab Bar */}
                <div
                    role="tablist"
                    aria-label="Conversion categories"
                    className="flex items-center gap-1 overflow-x-auto scrollbar-hide border-b border-line mb-6"
                >
                    {features.map((feature, index) => {
                        const isActive = activeFeature === index;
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
                                className={`relative px-4 py-3 text-sm whitespace-nowrap transition-colors cursor-pointer shrink-0 flex items-center gap-2 ${
                                    isActive
                                        ? 'font-bold text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-ink'
                                        : 'font-medium text-muted hover:text-ink'
                                }`}
                            >
                                <span>{feature.category}</span>
                                <span
                                    className={`font-mono text-xs px-1.5 py-0.5 rounded ${
                                        isActive
                                            ? 'bg-ink text-white'
                                            : isSearchHit
                                            ? 'bg-accent text-white'
                                            : 'bg-surface-subtle text-muted'
                                    }`}
                                >
                                    {feature.formatCount}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Specification Panel (Flat single card with hairline internal dividers) */}
                <div
                    key={activeFeature}
                    role="tabpanel"
                    className="bg-surface border border-line rounded-xl overflow-hidden animate-fade-in"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-line">
                        {/* Left Column (7 cols): Overview, Formats & Actions */}
                        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                            <div>
                                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                                    <div>
                                        <h3 className="text-2xl font-extrabold text-ink tracking-tight">
                                            {activeData.category}
                                        </h3>
                                        <p className="text-xs font-medium text-subtle mt-0.5">
                                            {activeData.tagline}
                                        </p>
                                    </div>

                                    <p className="font-mono text-xs font-semibold text-muted tabular-nums">
                                        {activeData.formatCount} formats · {activeData.pathCount} paths
                                    </p>
                                </div>

                                <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty mb-6">
                                    {activeData.description}
                                </p>

                                {/* Supported Formats */}
                                <div>
                                    <div className="flex items-center justify-between mb-2.5">
                                        <span className="text-xs font-bold uppercase tracking-wider text-ink">
                                            Supported Formats
                                        </span>
                                        {allFormats.length > INITIAL_VISIBLE_FORMATS && (
                                            <button
                                                type="button"
                                                onClick={() => setShowAllFormats((prev) => !prev)}
                                                className="text-xs font-semibold text-accent hover:text-accent-dark hover:underline cursor-pointer"
                                            >
                                                {showAllFormats
                                                    ? 'Show fewer'
                                                    : `View all ${allFormats.length}`}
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
                                                    className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors ${
                                                        isMatched
                                                            ? 'bg-accent text-white'
                                                            : 'bg-surface-subtle text-ink border border-line'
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
                                                className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-accent-soft text-accent-dark border border-accent/25 hover:border-accent cursor-pointer"
                                            >
                                                +{hiddenFormatCount} more
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Action Row */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-line">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <Button to="/convert" variant="primary" size="md">
                                        <span>Convert {activeData.category}</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>

                                    {activeData.discoverPath && (
                                        <Button to={activeData.discoverPath} variant="secondary" size="md">
                                            <BookOpen className="w-4 h-4" />
                                            <span>Format Guide</span>
                                        </Button>
                                    )}
                                </div>

                                <Link
                                    to="/discover"
                                    className="text-xs font-semibold text-muted hover:text-ink no-underline"
                                >
                                    All 73 formats →
                                </Link>
                            </div>
                        </div>

                        {/* Right Column (5 cols): Popular Conversion Flows & Highlights */}
                        <div className="lg:col-span-5 p-6 sm:p-8 bg-paper/50 flex flex-col justify-between gap-6">
                            {activeData.popularConversions && (
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                                            Popular Flows
                                        </h4>
                                        <span className="text-xs font-medium text-subtle">
                                            Open in converter
                                        </span>
                                    </div>

                                    <ul className="divide-y divide-line border-y border-line">
                                        {activeData.popularConversions.map((pair, idx) => (
                                            <li key={idx}>
                                                <Link
                                                    to="/convert"
                                                    className="group py-3 flex items-center justify-between gap-3 hover:bg-surface-subtle/60 -mx-2 px-2 rounded-md transition-colors no-underline"
                                                >
                                                    <div className="min-w-0">
                                                        <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-ink">
                                                            <span>{pair.from}</span>
                                                            <ArrowRight className="w-3.5 h-3.5 text-subtle group-hover:text-accent transition-colors" />
                                                            <span className="text-accent">{pair.to}</span>
                                                        </div>
                                                        <p className="text-xs text-muted mt-0.5 truncate">
                                                            {pair.label}
                                                        </p>
                                                    </div>

                                                    <span className="text-xs font-medium text-subtle bg-surface-subtle border border-line px-2 py-0.5 rounded shrink-0">
                                                        {pair.tag}
                                                    </span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Key Capabilities Checklist */}
                            <div>
                                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink mb-3">
                                    Highlights
                                </h4>
                                <ul className="space-y-2.5">
                                    {activeData.highlight.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5">
                                            <Check
                                                className="w-4 h-4 text-success shrink-0 mt-0.5"
                                                strokeWidth={2.5}
                                            />
                                            <span className="text-sm text-muted leading-snug text-pretty">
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
