import React from 'react';

const TermsPage = () => {
    const terms = [
        {
            title: "Acceptance of Terms",
            content: "By accessing and using FlexiFile, you accept and agree to be bound by the terms and provisions of this agreement. The platform is provided \"as is\" and free of charge."
        },
        {
            title: "System Usage Limitations",
            content: "To ensure system stability and fair resource allocation for all users, FlexiFile enforces a strict maximum file size limit of 100MB per conversion. Users must not attempt to bypass these payload restrictions, automate malicious scripts, or launch denial-of-service attacks against the public API endpoints."
        },
        {
            title: "Content Restrictions",
            content: "You agree not to use FlexiFile to process illegal, malicious, or heavily encrypted files intended to exploit or damage backend architecture. While we do not proactively inspect file contents, we reserve the right to permanently block IP addresses that repeatedly trigger severe server faults with intentional malicious payloads."
        },
        {
            title: "Disclaimer of Warranties",
            content: "While we leverage industry-leading open-source libraries for formatting, we cannot guarantee 100% pixel-perfect formatting retention across complex proprietary document conversions (e.g., highly stylized PDFs to DOCX). You are responsible for verifying the integrity of your converted documents."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="opacity-0 animate-fade-in-up">
                    
                    <div className="mb-12 text-center md:text-left">
                        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">Legal</p>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Terms of Service</h1>
                        <p className="text-lg text-slate-600 max-w-2xl">
                            Please read these terms carefully before utilizing the FlexiFile conversion engine.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="border-b border-slate-100 bg-slate-50/50 px-8 py-4 flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500">Document Version 1.0</span>
                            <span className="text-xs font-semibold text-slate-500">Effective Date: December 1st, 2025</span>
                        </div>
                        
                        <div className="p-8 md:p-12">
                            <div className="space-y-12">
                                {terms.map((term, index) => (
                                    <div key={index} className="flex flex-col md:flex-row gap-4 md:gap-8">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold">
                                                {index + 1}
                                            </div>
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-slate-900 mb-3">{term.title}</h2>
                                            <p className="text-slate-600 leading-relaxed">
                                                {term.content}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                                {/* Support Callout */}
                                <div className="mt-12 pt-8 border-t border-slate-100">
                                    <h2 className="text-xl font-bold text-slate-900 mb-3">Support & Contact</h2>
                                    <p className="text-slate-600 leading-relaxed">
                                        If you have any questions or encounter severe bugs, please contact us via our <a href="/help" className="text-slate-900 font-semibold underline decoration-slate-300 hover:decoration-slate-900 transition-colors">Help & Support</a> page.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TermsPage;