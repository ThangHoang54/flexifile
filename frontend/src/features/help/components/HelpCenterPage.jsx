import React from "react";
import {
    HelpCircle,
    ShieldCheck,
    FileType,
    AlertTriangle,
    Mail,
    ChevronDown,
    Settings2,
    CloudUpload,
    Search,
    Book,
    Zap,
    MessageSquare,
    ArrowRight
} from "lucide-react";
import { categories, quickLinks } from "../data/helpData";
import { useFaqSearch } from "../hooks/useFaqSearch";
import { Link } from "react-router-dom";

const getIcon = (iconName, className) => {
    const icons = {
        CloudUpload: <CloudUpload className={className} />,
        FileType: <FileType className={className} />,
        ShieldCheck: <ShieldCheck className={className} />,
        AlertTriangle: <AlertTriangle className={className} />,
        Mail: <Mail className={className} />,
        Book: <Book className={className} />,
        Zap: <Zap className={className} />,
        Settings2: <Settings2 className={className} />
    };
    return icons[iconName] || <HelpCircle className={className} />;
};

const HelpCenterPage = () => {
    const {
        openIndex,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        toggleFAQ,
        filteredFaqs
    } = useFaqSearch();

    const handleOpenAssistant = () => {
        window.dispatchEvent(new CustomEvent("flexifile:open-chat"));
    };

    return (
        <main className="screen-section py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-paper text-ink">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start animate-fade-in">
                {/* Left Column: Header, Search, Filters, Quick Links & Assistant CTA */}
                <div className="lg:col-span-5 space-y-6">
                    <div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight leading-[1.06] mb-2">
                            Help Center<span className="text-accent">.</span>
                        </h1>
                        <p className="text-sm sm:text-base text-muted leading-relaxed text-pretty">
                            Answers to common questions about supported formats, file limits, and privacy.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div>
                        <label htmlFor="faq-search" className="sr-only">
                            Search frequently asked questions
                        </label>
                        <div className="relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-subtle pointer-events-none" />
                            <input
                                id="faq-search"
                                type="text"
                                placeholder="Search for answers..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-surface border-2 border-line-strong rounded-2xl text-sm font-semibold text-ink placeholder:text-subtle focus:border-accent transition-colors"
                            />
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter FAQ by category">
                        {categories.map((category) => {
                            const isSelected = activeCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-3.5 py-1.5 rounded-2xl border-2 text-xs font-extrabold uppercase tracking-wide transition-all duration-100 cursor-pointer ${
                                        isSelected
                                            ? "bg-chassis text-white border-chassis shadow-[0_3px_0_#000000] active:translate-y-[2px] active:shadow-[0_1px_0_#000000]"
                                            : "bg-surface text-muted border-line-strong shadow-[0_3px_0_#c2c8d0] hover:text-ink active:translate-y-[2px] active:shadow-[0_1px_0_#c2c8d0]"
                                    }`}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>

                    {/* Quick Links Section (Proper h2 -> h3 heading hierarchy) */}
                    <div>
                        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-subtle mb-3">
                            Quick Resources
                        </h2>
                        <div className="divide-y divide-line border-y border-line">
                            {quickLinks.map((item, idx) => (
                                <Link
                                    key={idx}
                                    to={item.to || "/discover"}
                                    className="group py-3.5 flex items-center justify-between gap-3 hover:bg-surface-subtle/60 -mx-2 px-2 rounded-md transition-colors no-underline"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-line flex items-center justify-center text-ink shrink-0">
                                            {getIcon(item.icon, "w-4 h-4")}
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="text-sm font-bold text-ink group-hover:text-accent transition-colors truncate">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs text-muted truncate">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-subtle group-hover:text-ink group-hover:translate-x-0.5 transition-all shrink-0" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Assistant & Converter CTA */}
                    <div className="bg-chassis text-white rounded-2xl p-6 border-2 border-chassis-line shadow-[0_5px_0_#000000]">
                        <h2 className="text-lg font-bold text-white mb-1.5">
                            Still need assistance?
                        </h2>
                        <p className="text-chassis-muted mb-5 text-sm leading-relaxed text-pretty">
                            Ask the Flexi assistant about supported formats or conversion errors.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={handleOpenAssistant}
                                className="inline-flex items-center justify-center gap-2 btn-duo-accent text-xs sm:text-sm px-5 py-2.5 cursor-pointer"
                            >
                                <MessageSquare className="w-4 h-4" />
                                <span>Ask Flexi Assistant</span>
                            </button>
                            <Link
                                to="/convert"
                                className="inline-flex items-center justify-center gap-1.5 btn-duo-dark-outline text-xs sm:text-sm px-5 py-2.5 no-underline"
                            >
                                <span>Open Converter</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Column: FAQ Accordion List */}
                <div className="lg:col-span-7">
                    <div className="flex items-baseline justify-between mb-4">
                        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-subtle">
                            Frequently Asked Questions
                        </h2>
                        <span className="font-mono text-xs font-medium text-muted">
                            {filteredFaqs.length} {filteredFaqs.length === 1 ? "result" : "results"}
                        </span>
                    </div>

                    {filteredFaqs.length > 0 ? (
                        <div className="bg-surface border-2 border-line rounded-2xl shadow-[0_4px_0_#dde1e6] divide-y-2 divide-line overflow-hidden">
                            {filteredFaqs.map((faq, index) => {
                                const isOpen = openIndex === index;
                                return (
                                    <div key={index}>
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => toggleFAQ(index)}
                                            className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-surface-subtle/50 transition-colors cursor-pointer"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-line flex items-center justify-center text-ink shrink-0">
                                                    {getIcon(faq.icon, "w-4 h-4")}
                                                </div>
                                                <h3 className="font-bold text-sm sm:text-base text-ink">
                                                    {faq.question}
                                                </h3>
                                            </div>
                                            <ChevronDown
                                                className={`w-4 h-4 text-subtle shrink-0 transition-transform duration-150 ${
                                                    isOpen ? "rotate-180 text-ink" : ""
                                                }`}
                                            />
                                        </button>

                                        <div
                                            className={`grid transition-[grid-template-rows] duration-150 ease-out ${
                                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                            }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="px-5 pb-5 pl-16">
                                                    <p className="text-sm text-muted leading-relaxed text-pretty">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-12 px-6 bg-surface rounded-xl border border-dashed border-line-strong">
                            <AlertTriangle className="w-8 h-8 text-subtle mx-auto mb-3" />
                            <p className="text-muted text-sm font-medium">
                                No matching questions found for &ldquo;{searchQuery.replace(/[-–—;]/g, " ")}&rdquo;
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};

export default HelpCenterPage;
