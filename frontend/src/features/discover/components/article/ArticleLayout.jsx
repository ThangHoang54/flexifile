import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SharedTimeline from "./SharedTimeline";
import SharedTableOfContents from "./SharedTableOfContents";
import SharedArticleSection from "./SharedArticleSection";

const themes = {
  "Document Formats": {
    solid: "bg-blue-600 text-white",
    text: "text-blue-600",
    dot: "border-blue-600",
    badge: "bg-blue-50 text-blue-700 border-blue-200"
  },
  "Image Formats": {
    solid: "bg-purple-600 text-white",
    text: "text-purple-600",
    dot: "border-purple-600",
    badge: "bg-purple-50 text-purple-700 border-purple-200"
  },
  "Audio & Video Formats": {
    solid: "bg-orange-500 text-white",
    text: "text-orange-600",
    dot: "border-orange-500",
    badge: "bg-orange-50 text-orange-700 border-orange-200"
  },
  "Archive Formats": {
    solid: "bg-emerald-600 text-white",
    text: "text-emerald-600",
    dot: "border-emerald-600",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200"
  },
  "Data Formats": {
    solid: "bg-indigo-600 text-white",
    text: "text-indigo-600",
    dot: "border-indigo-600",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200"
  }
};

const ArticleLayout = ({
  categoryBadge = "Document Formats",
  heroData,
  introText,
  timelineEvents = [],
  sections = [],
  conclusionTitle,
  conclusionText,
}) => {
  const theme = themes[categoryBadge] || themes["Document Formats"];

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
    <article className="font-sans text-slate-800">
      {/* Compact Header (No small icon+text pill above title) */}
      <header className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <Link
            to="/discover"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-1.5 no-underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Format Guides</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {heroData.title}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            {heroData.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${theme.badge}`}>
            {sections.length} Formats Covered
          </span>
        </div>
      </header>

      {/* Mobile & Tablet Horizontal Section Selector */}
      <div className="lg:hidden mb-4 -mx-4 sm:mx-0 px-4 sm:px-3 py-2 bg-white sm:rounded-xl border-y sm:border border-slate-200/90 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
          {pages.map((page, idx) => {
            const isActive = activeId === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setActiveId(page.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? `${theme.solid} shadow-2xs`
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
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
            activeClass={theme.solid}
          />
        </div>

        {/* Active Page Card */}
        <div className="lg:col-span-9 bg-white border border-slate-200/90 rounded-2xl shadow-2xs overflow-hidden">
          <div key={activeId} className="p-5 sm:p-7 animate-fade-in">
            {activeId === "overview" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-6 space-y-4">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Overview
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                    {introText}
                  </p>
                  {heroData.heroImage && (
                    <div className="rounded-xl overflow-hidden border border-slate-200 max-h-52">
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

                <div className="xl:col-span-6">
                  <SharedTimeline
                    events={timelineEvents}
                    dotClass={theme.dot}
                    badgeClass={theme.badge}
                  />
                </div>
              </div>
            )}

            {activeSection && <SharedArticleSection section={activeSection} />}

            {activeId === "conclusion" && (
              <div className="py-4 text-center max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                  {conclusionTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {conclusionText}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/convert"
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl ${theme.solid} text-xs sm:text-sm font-semibold shadow-xs transition-opacity hover:opacity-95 no-underline`}
                  >
                    <span>Convert Your Files Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/discover"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors no-underline"
                  >
                    <span>Explore Other Format Guides</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Pagination Footer Bar */}
          <div className="px-5 sm:px-7 py-3.5 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-2">
            {prevPage ? (
              <button
                type="button"
                onClick={() => setActiveId(prevPage.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="truncate max-w-36 sm:max-w-none">{prevPage.label}</span>
              </button>
            ) : (
              <span />
            )}

            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              Page {currentIndex + 1} of {pages.length}
            </span>

            {nextPage ? (
              <button
                type="button"
                onClick={() => setActiveId(nextPage.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-95 cursor-pointer ${theme.solid}`}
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
