import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SharedTimeline from "./SharedTimeline";
import SharedTableOfContents from "./SharedTableOfContents";
import SharedArticleSection from "./SharedArticleSection";
import Button from "../../../../shared/components/Button";

const ArticleLayout = ({
    categoryBadge = "Document Formats",
    heroData,
    introText,
    timelineEvents = [],
    sections = [],
    conclusionTitle,
    conclusionText,
}) => {
    const pages = useMemo(
        () => [
            { id: "overview", label: "Overview & History" },
            ...sections.map((s) => ({ id: s.id, label: s.title.split("(")[0].trim() })),
            { id: "conclusion", label: "Summary & Convert" },
        ],
        [sections]
    );

    const [activeId, setActiveId] = useState("overview");

    const currentIndex = Math.max(0, pages.findIndex((p) => p.id === activeId));
    const prevPage = pages[currentIndex - 1];
    const nextPage = pages[currentIndex + 1];
    const activeSection = sections.find((s) => s.id === activeId);

    return (
        <article className="text-ink">
            {/* Compact Header */}
            <header className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-line">
                <div>
                    <Link
                        to="/discover"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink mb-2 no-underline"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>All Format Guides</span>
                    </Link>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight leading-tight text-balance">
                        {heroData.title}
                    </h1>
                    <p className="mt-1.5 text-sm text-muted max-w-2xl leading-relaxed text-pretty">
                        {heroData.subtitle}
                    </p>
                </div>

                <div className="shrink-0">
                    <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-md bg-surface border border-line text-ink">
                        {categoryBadge} · {sections.length} formats
                    </span>
                </div>
            </header>

            {/* Mobile & Tablet Horizontal Section Selector */}
            <div className="lg:hidden mb-5 pb-3 border-b border-line">
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
                    {pages.map((page, idx) => {
                        const isActive = activeId === page.id;
                        return (
                            <button
                                key={page.id}
                                type="button"
                                onClick={() => setActiveId(page.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                                    isActive
                                        ? "bg-ink text-white"
                                        : "bg-surface text-muted border border-line hover:text-ink hover:border-ink"
                                }`}
                            >
                                {idx + 1}. {page.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Reader Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Desktop Sidebar */}
                <div className="hidden lg:block lg:col-span-3">
                    <SharedTableOfContents
                        items={pages}
                        activeId={activeId}
                        onSelect={setActiveId}
                    />
                </div>

                {/* Active Page Surface (Flat card with hairline internal sections) */}
                <div className="lg:col-span-9 bg-surface border border-line rounded-xl overflow-hidden">
                    <div key={activeId} className="p-6 sm:p-8 animate-fade-in">
                        {activeId === "overview" && (
                            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                                <div className="xl:col-span-6 space-y-4">
                                    <h2 className="text-xl font-bold text-ink">Overview</h2>
                                    <p className="text-sm leading-relaxed text-muted text-pretty">
                                        {introText}
                                    </p>
                                    {heroData.heroImage && (
                                        <div className="rounded-lg overflow-hidden border border-line max-h-56">
                                            <img
                                                src={heroData.heroImage}
                                                alt={heroData.title}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="xl:col-span-6 xl:border-l xl:border-line xl:pl-8">
                                    <SharedTimeline events={timelineEvents} />
                                </div>
                            </div>
                        )}

                        {activeSection && <SharedArticleSection section={activeSection} />}

                        {activeId === "conclusion" && (
                            <div className="py-6 max-w-2xl">
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mb-3">
                                    {conclusionTitle}
                                </h2>
                                <p className="text-sm text-muted leading-relaxed text-pretty mb-6">
                                    {conclusionText}
                                </p>
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                    <Button to="/convert" variant="accent" size="md">
                                        <span>Convert Your Files Now</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                    <Button to="/discover" variant="secondary" size="md">
                                        <span>Explore Other Guides</span>
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Pagination Footer Bar */}
                    <div className="px-6 sm:px-8 py-4 bg-surface-subtle/60 border-t border-line flex items-center justify-between gap-2">
                        {prevPage ? (
                            <button
                                type="button"
                                onClick={() => setActiveId(prevPage.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-line-strong text-xs font-semibold text-ink hover:border-ink transition-colors cursor-pointer"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                <span className="truncate max-w-36 sm:max-w-none">{prevPage.label}</span>
                            </button>
                        ) : (
                            <span />
                        )}

                        <span className="font-mono text-xs font-medium text-muted tabular-nums">
                            {currentIndex + 1} / {pages.length}
                        </span>

                        {nextPage ? (
                            <button
                                type="button"
                                onClick={() => setActiveId(nextPage.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ink hover:bg-accent text-white text-xs font-semibold transition-colors cursor-pointer"
                            >
                                <span className="truncate max-w-36 sm:max-w-none">{nextPage.label}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                        ) : (
                            <span />
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
};

export default ArticleLayout;
