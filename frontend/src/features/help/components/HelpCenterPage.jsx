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

// Semantic topic color palettes so icons aren't all Documents blue
const getIconTheme = (iconName) => {
    switch (iconName) {
        case "CloudUpload":
        case "Zap":
        case "Settings2":
            return {
                box: "bg-orange-50 border-orange-200/80",
                icon: "text-orange-600",
                hoverText: "group-hover:text-orange-600"
            };
        case "Book":
        case "FileType":
            return {
                box: "bg-purple-50 border-purple-200/80",
                icon: "text-purple-600",
                hoverText: "group-hover:text-purple-600"
            };
        case "ShieldCheck":
            return {
                box: "bg-emerald-50 border-emerald-200/80",
                icon: "text-emerald-600",
                hoverText: "group-hover:text-emerald-600"
            };
        case "AlertTriangle":
            return {
                box: "bg-amber-50 border-amber-200/80",
                icon: "text-amber-600",
                hoverText: "group-hover:text-amber-600"
            };
        case "Mail":
            return {
                box: "bg-indigo-50 border-indigo-200/80",
                icon: "text-indigo-600",
                hoverText: "group-hover:text-indigo-600"
            };
        default:
            return {
                box: "bg-emerald-50 border-emerald-200/80",
                icon: "text-emerald-600",
                hoverText: "group-hover:text-emerald-600"
            };
    }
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
        <main className="screen-section py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-slate-50 text-slate-800 font-sans">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start animate-fade-in">
                {/* Left Column: Header, Search, Category Filters, Quick Links & Assistant CTA */}
                <div className="lg:col-span-5 space-y-5">
                    <div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-2">
                            Help Center
                        </h1>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                            Find quick answers, format guides, and troubleshooting tips for FlexiFile.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search for answers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none transition-colors shadow-2xs"
                        />
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex flex-wrap gap-1.5">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setActiveCategory(category)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                                    activeCategory === category
                                        ? "bg-slate-900 text-white shadow-2xs"
                                        : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Quick Links Grid with Semantic Colors */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                        {quickLinks.map((item, idx) => {
                            const theme = getIconTheme(item.icon);
                            return (
                                <Link
                                    key={idx}
                                    to={item.to || "/discover"}
                                    className="group bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs hover:border-slate-300 transition-colors no-underline flex items-center justify-between gap-3"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${theme.box}`}>
                                            {getIcon(item.icon, `w-4 h-4 ${theme.icon}`)}
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className={`text-xs sm:text-sm font-bold text-slate-900 ${theme.hoverText} transition-colors truncate`}>
                                                {item.title}
                                            </h3>
                                            <p className="text-xs text-slate-500 truncate">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all shrink-0" />
                                </Link>
                            );
                        })}
                    </div>

                    {/* Assistant & Converter CTA Card */}
                    <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-xs">
                        <h2 className="text-base sm:text-lg font-bold mb-1">
                            Still need assistance?
                        </h2>
                        <p className="text-slate-300 mb-4 text-xs sm:text-sm leading-relaxed">
                            Chat with our built-in Flexi Teammate assistant for instant answers about file formats and conversions.
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                            <button
                                type="button"
                                onClick={handleOpenAssistant}
                                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                            >
                                <MessageSquare className="w-4 h-4 text-emerald-600" />
                                <span>Ask Flexi Assistant</span>
                            </button>
                            <Link
                                to="/convert"
                                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors no-underline"
                            >
                                <span>Open Converter</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Column: FAQ Accordion List */}
                <div className="lg:col-span-7 space-y-2.5 lg:max-h-[calc(100svh-8rem)] lg:overflow-y-auto lg:pr-1">
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((faq, index) => {
                            const theme = getIconTheme(faq.icon);
                            return (
                                <div
                                    key={index}
                                    className={`bg-white border rounded-2xl transition-colors ${
                                        openIndex === index
                                            ? "border-slate-300 shadow-xs"
                                            : "border-slate-200/90 hover:border-slate-300 shadow-2xs"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFAQ(index)}
                                        className="w-full flex items-center justify-between p-4 sm:p-5 text-left group cursor-pointer"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`border p-2 rounded-xl shrink-0 ${theme.box}`}>
                                                {getIcon(faq.icon, `w-4 h-4 ${theme.icon}`)}
                                            </div>
                                            <h2 className="font-bold text-sm sm:text-base text-slate-900">
                                                {faq.question}
                                            </h2>
                                        </div>
                                        <div className={`transition-transform duration-200 shrink-0 ml-3 ${openIndex === index ? "rotate-180" : ""}`}>
                                            <ChevronDown className="w-4 h-4 text-slate-400" />
                                        </div>
                                    </button>

                                    <div
                                        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                                            openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="px-4 sm:px-5 pb-4 sm:pb-5 border-t border-slate-100 pt-3.5">
                                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
                            <AlertTriangle className="w-9 h-9 text-amber-500 mx-auto mb-2.5" />
                            <p className="text-slate-600 text-sm font-medium">
                                No matching questions found for "{searchQuery.replace(/[-–—;]/g, " ")}"
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};

export default HelpCenterPage;
