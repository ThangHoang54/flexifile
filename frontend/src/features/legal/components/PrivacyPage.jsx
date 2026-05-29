import React from 'react';

const PrivacyPage = () => {
    const policies = [
        {
            title: "Information We Do Not Collect",
            content: "Unlike traditional web services, we do not require you to create an account, we do not track your IP address across third-party ad networks, and we strictly do not read, analyze, or mine the contents of the files you upload to our servers."
        },
        {
            title: "Ephemeral File Handling",
            content: "When you upload a file for conversion, it is securely transmitted to our backend. The file exists on our temporary server disks for a maximum of 30 minutes to allow you time to download the converted output. After this exact window, the original and converted files are permanently deleted via automated system processes."
        },
        {
            title: "Newsletter Subscriptions",
            content: "If you choose to subscribe to our newsletter, your email address is securely proxied through our backend and stored safely with our email provider. We will never sell, rent, or distribute your email address to third parties."
        },
        {
            title: "Ad-Free & Tracker-Free",
            content: "FlexiFile is completely ad-free. We do not integrate third-party advertising trackers, social media pixels, or invasive analytics scripts into our frontend application."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="opacity-0 animate-fade-in-up">
                    
                    <div className="mb-12 text-center md:text-left">
                        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">Legal</p>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Privacy Policy</h1>
                        <p className="text-lg text-slate-600 max-w-2xl">
                            We believe your data is yours. FlexiFile was built on the principle of absolute minimal data collection.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="border-b border-slate-100 bg-slate-50/50 px-8 py-4 flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500">Document Version 1.0</span>
                            <span className="text-xs font-semibold text-slate-500">Last Updated: December 1st, 2025</span>
                        </div>
                        
                        <div className="p-8 md:p-12">
                            <div className="space-y-12">
                                {policies.map((policy, index) => (
                                    <div key={index} className="flex flex-col md:flex-row gap-4 md:gap-8">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold">
                                                {index + 1}
                                            </div>
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-slate-900 mb-3">{policy.title}</h2>
                                            <p className="text-slate-600 leading-relaxed">
                                                {policy.content}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PrivacyPage;