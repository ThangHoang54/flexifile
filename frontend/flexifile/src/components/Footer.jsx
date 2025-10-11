import React, { useState, useEffect } from "react";
import { Mail, Linkedin, Facebook, Twitter, Instagram, Youtube, Github } from "lucide-react";
import { motion } from "framer-motion";
import { sendWelcomeEmail } from "../hooks/emailJS"

function Footer() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState(null);

    function validateEmail(e) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    }

    async function handleSubscribe(e) {
        e.preventDefault();
        if (!validateEmail(email)) {
            setStatus("error");
            return;
        }
        setStatus("loading");
        
        try {
            await new Promise((r) => setTimeout(r, 700));
            await sendWelcomeEmail(email);
            setStatus("success");
            setEmail("");
        } catch (err) {
            setStatus("error");
        }
    }

    useEffect(() => {
        if (status) {
            const timer = setTimeout(() => setStatus(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [status]);

    return (
        <footer className="bg-gradient-to-b from-white to-slate-50 border-t border-slate-200 w-full">
            <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8"
                >
                    {/* Brand Section - Enhanced */}
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg">
                                <img src="/FlexiFile-Logo.png" alt="FlexiFile" className="w-10 h-10 object-contain rounded" aria-hidden="true"/>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">FlexiFile</h3>
                                <p className="text-xs text-slate-500 font-medium">Fast. Private. Free.</p>
                            </div>
                        </div>

                        <p className="text-slate-600 leading-relaxed mb-6 max-w-md">
                            Convert documents, images, audio, video and archive instantly with complete privacy. 
                            No watermarks, no paywalls, no compromises.
                        </p>

                        {/* Social Links - Redesigned */}
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-slate-500 mr-2">Follow us</span>
                            {[
                                { icon: Twitter, label: "Twitter" },
                                { icon: Linkedin, label: "LinkedIn" },
                                { icon: Github, label: "GitHub" },
                                { icon: Youtube, label: "YouTube" },
                                { icon: Instagram, label: "Instagram" }
                            ].map(({ icon: Icon, label }) => (
                                <a
                                    key={label}
                                    href="#"
                                    aria-label={`Follow on ${label}`}
                                    className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:border-slate-900 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md group"
                                >
                                    <Icon className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation - Simplified for 4 pages */}
                    <nav className="lg:col-span-4 grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Navigate</h4>
                            <ul className="space-y-3">
                                {["Home", "Convert", "Discover", "Help"].map((item) => (
                                    <li key={item}>
                                        <a 
                                            href={`${item.toLowerCase()}`} 
                                            className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium flex items-center gap-2 group"
                                        >
                                            <span className="w-0 h-0.5 bg-slate-900 group-hover:w-4 transition-all duration-300"></span>
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">Support</h4>
                            <ul className="space-y-3">
                                {["Documentation", "FAQ", "Contact", "Status"].map((item) => (
                                    <li key={item}>
                                        <a 
                                            href="#" 
                                            className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium flex items-center gap-2 group"
                                        >
                                            <span className="w-0 h-0.5 bg-slate-900 group-hover:w-4 transition-all duration-300"></span>
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>

                    {/* Newsletter - Enhanced */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                            <h4 className="text-lg font-semibold text-slate-900 mb-2">Stay Updated</h4>
                            <p className="text-sm text-slate-600 mb-4">
                                Get tips, updates, and exclusive features.
                            </p>

                            <div className="space-y-3">
                                <div className="relative">
                                    <input
                                        id="footer-email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
                                        placeholder="your@email.com"
                                        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                                        aria-invalid={status === "error"}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={handleSubscribe}
                                    disabled={status === "loading"}
                                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                                    aria-label="Subscribe to newsletter"
                                >
                                    <Mail className="w-4 h-4" />
                                    <span>{status === "loading" ? "Subscribing..." : "Subscribe"}</span>
                                </button>

                                <div className="min-h-[1.25rem]">
                                    {status === "success" && (
                                        <motion.p 
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-xs text-green-600 font-medium"
                                        >
                                            ✓ Check your inbox for confirmation
                                        </motion.p>
                                    )}
                                    {status === "error" && (
                                        <motion.p 
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-xs text-rose-600 font-medium"
                                        >
                                            Please enter a valid email
                                        </motion.p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Bar - Cleaner */}
                <div className="mt-12 pt-4 border-t border-gray-100 sm:mx-auto lg:my-8 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-slate-500">
                            ©2025 - {new Date().getFullYear()} FlexiFile. All rights reserved.
                        </p>

                        <div className="flex items-center gap-6">
                            {["Privacy", "Terms", "Security"].map((item, idx) => (
                                <React.Fragment key={item}>
                                    {idx > 0 && <span className="text-slate-300">•</span>}
                                    <a 
                                        href="#" 
                                        className="text-sm text-slate-600 hover:text-slate-900 transition-colors font-medium"
                                    >
                                        {item}
                                    </a>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;