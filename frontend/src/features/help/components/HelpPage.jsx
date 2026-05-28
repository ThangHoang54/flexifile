import React from "react";
import { HelpCircle, ShieldCheck, FileType, AlertTriangle, Mail, ChevronDown, Settings2, CloudUpload, Search, Book, Zap, Facebook } from "lucide-react";
import { categories, quickLinks } from "../data/helpData";
import { useFaqSearch } from "../hooks/useFaqSearch";
import { Link } from "react-router-dom";

// Icon mapping helper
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

const HelpPage = () => {
    // Tier 2: State Logic
    const {
        openIndex,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        toggleFAQ,
        filteredFaqs
    } = useFaqSearch();

    return (
        <main className="min-h-screen py-16 px-6 bg-gradient-to-br from-slate-50 via-amber-50/40 to-slate-100 text-gray-800 relative overflow-hidden">
        
        {/* 2.5D Floating Glass Orbs for Premium Aesthetic */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-300 rounded-full opacity-20 blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-40 right-10 w-72 h-72 bg-blue-300 rounded-full opacity-20 blur-[80px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
            <div className="flex justify-center mb-5">
                <div className="bg-white/50 backdrop-blur-md p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60">
                <HelpCircle className="w-12 h-12 text-amber-500" />
                </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 text-slate-900 tracking-tight">
                Help Center
            </h1>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Find quick answers, tips, and troubleshooting guides for FlexiFile
            </p>
            </div>

            {/* Search Bar (Glassmorphism) */}
            <div className="mb-10">
            <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 focus:outline-none transition-all shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                />
            </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((category) => (
                <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 backdrop-blur-sm ${
                    activeCategory === category
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30 border-transparent"
                    : "bg-white/60 text-slate-600 border border-white hover:bg-white hover:shadow-md"
                }`}
                >
                {category}
                </button>
            ))}
            </div>

            {/* FAQ Section */}
            <div className="space-y-4 mb-16">
            {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => (
                <div
                    key={index}
                    className={`bg-white/60 backdrop-blur-md border rounded-2xl shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 ${
                    openIndex === index ? "border-amber-300 bg-white/90" : "border-white/60"
                    }`}
                >
                    <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 text-left group"
                    >
                    <div className="flex items-center gap-4">
                        <div className="group-hover:scale-110 transition-transform bg-amber-50 p-2 rounded-xl">
                        {getIcon(faq.icon, "w-6 h-6 text-amber-500")}
                        </div>
                        <div>
                        <h2 className="font-semibold text-lg mb-1 text-slate-800">{faq.question}</h2>
                        </div>
                    </div>
                    <div className={`transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}>
                        <ChevronDown className="w-6 h-6 text-slate-400" />
                    </div>
                    </button>

                    <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                    >
                    <div className="px-6 pb-6 border-t border-slate-100/50 pt-4">
                        <p className="text-slate-600 leading-relaxed">
                        {faq.answer}
                        </p>
                    </div>
                    </div>
                </div>
                ))
            ) : (
                <div className="text-center py-16 bg-white/50 backdrop-blur-md rounded-2xl border-2 border-dashed border-slate-300">
                <AlertTriangle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 text-lg font-medium">No results found for "{searchQuery}"</p>
                </div>
            )}
            </div>

            {/* Contact CTA */}
            <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-3xl p-10 text-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] relative overflow-hidden">
            <div className="max-w-2xl mx-auto relative z-10">
                <h2 className="text-3xl font-bold mb-3 text-slate-900">Still need help?</h2>
                <p className="text-slate-600 mb-8 text-lg">
                We're here to assist you — reach out to our team on social media or send us a direct message.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {/* Corrected Buttons per requirements */}
                <a
                    href="https://facebook.com/your-page"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                    <Facebook className="w-5 h-5" />
                    Message on Facebook
                </a>
                <Link 
                    to="/contact" 
                    className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                    <Mail className="w-5 h-5" />
                    Go to Contact Page
                </Link>
                </div>
            </div>
            </div>
        </div>
        </main>
    );
};

export default HelpPage;