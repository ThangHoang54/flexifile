import React, { useState, useEffect } from "react";
import { Mail, Linkedin, Twitter, Instagram, Youtube, Github } from "lucide-react";
import { motion } from "framer-motion";
import { sendWelcomeEmail } from "../../core/api/emailClient"
import { Link } from 'react-router-dom';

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
            // Awaits the actual backend HTTP network response
            await sendWelcomeEmail(email);
            setStatus("success");
            setEmail("");
        } catch (err) {
            // Logs the strictly formatted error from httpHelper
            console.error("Subscription failed:", err.message || err);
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
        <footer className="bg-gray-300 border-t border-gray-100 w-full">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-6"
                >
                    {/* Brand Section - Compact */}
                    <div className="md:col-span-4">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center shadow-md">
                                <img 
                                    src="/FlexiFile-Logo.png" 
                                    alt="FlexiFile" 
                                    className="w-6 h-6 object-contain rounded select-none pointer-events-none"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-black tracking-tight">FlexiFile</h3>
                                <p className="text-[10px] text-gray-500 font-medium">Fast. Private. Free.</p>
                            </div>
                        </div>

                        <p className="text-xs text-gray-600 leading-relaxed mb-4 max-w-sm">
                            Convert documents, images, audio, video and archive instantly with complete privacy. 
                            No watermarks, no paywalls, no compromises.
                        </p>

                        {/* Social Links - Compact with animations */}
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-medium text-gray-500 mr-1">Follow us</span>
                            {[
                                { icon: Twitter, label: "Twitter", url: "#" },
                                { icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/thanghoangm54" },
                                { icon: Github, label: "GitHub", url: "https://github.com/ThangHoang54" },
                                { icon: Youtube, label: "YouTube", url: "#" },
                                { icon: Instagram, label: "Instagram", url: "#" },
                            ].map(({ icon: Icon, label, url }) => (
                                <a
                                    key={label}
                                    href={url}
                                    target="_blank"
                                    aria-label={`Follow on ${label}`}
                                    className="w-7 h-7 rounded-lg bg-gray-200 border border-gray-300 hover:border-black hover:bg-black hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md group"
                                >
                                    <Icon className="w-3.5 h-3.5 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation - Compact with hover animations */}
                    <nav className="md:col-span-5 grid grid-cols-2 gap-6">
                        <div>
                            <h4 className="text-xs font-semibold text-black mb-3 uppercase tracking-wider">Navigate</h4>
                            <ul className="space-y-2">
                                {["Home", "Convert", "Discover", "Help"].map((item) => (
                                    <li key={item}>
                                        <Link 
                                            to={(item === "Home") ? "/" : `/${item.toLowerCase()}`}
                                            className="text-xs text-gray-600 hover:text-black transition-colors font-medium flex items-center gap-2 group"
                                        >
                                            <span className="w-0 h-0.5 bg-black group-hover:w-3 transition-all duration-300"></span>
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-semibold text-black mb-3 uppercase tracking-wider">Support</h4>
                            <ul className="space-y-2">
                                {["Documentation", "Status"].map((item) => (
                                    <li key={item}>
                                        <Link
                                            to={`/${item.toLowerCase()}`}
                                            className="text-xs text-gray-600 hover:text-black transition-colors font-medium flex items-center gap-2 group"
                                        >
                                            <span className="w-0 h-0.5 bg-black group-hover:w-3 transition-all duration-300"></span>
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>

                    {/* Newsletter - Compact with enhanced styling */}
                    <div className="md:col-span-3">
                        <div className="bg-gray-200 rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
                            <h4 className="text-sm font-semibold text-black mb-1.5">Stay Updated</h4>
                            <p className="text-xs text-gray-600 mb-3">
                                Get tips, updates, and exclusive features.
                            </p>

                            <div className="space-y-2">
                                <div className="relative">
                                    <input
                                        id="footer-email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
                                        placeholder="your@email.com"
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                                        aria-invalid={status === "error"}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={handleSubscribe}
                                    disabled={status === "loading"}
                                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-black px-3 py-2 text-xs font-semibold text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                                    aria-label="Subscribe to newsletter"
                                >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>{status === "loading" ? "Subscribing..." : "Subscribe"}</span>
                                </button>

                                <div className="min-h-[1rem]">
                                    {status === "success" && (
                                        <motion.p 
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-[10px] text-green-600 font-medium"
                                        >
                                            ✓ Check your inbox for confirmation
                                        </motion.p>
                                    )}
                                    {status === "error" && (
                                        <motion.p 
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-[10px] text-red-600 font-medium"
                                        >
                                            Please enter a valid email
                                        </motion.p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Bar - Compact */}
                <div className="pt-4 border-t border-gray-100">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-xs text-gray-500">
                            ©2025 - {new Date().getFullYear()} FlexiFile. All rights reserved. | Developed by Hoang Minh Thang
                        </p>

                        <div className="flex items-center gap-4">
                            {["Privacy", "Terms", "Security"].map((item, idx) => (
                                <React.Fragment key={item}>
                                    {idx > 0 && <span className="text-gray-300">•</span>}
                                    <Link 
                                        to={`/${item.toLowerCase()}`}
                                        className="text-xs text-gray-600 hover:text-black transition-colors font-medium"
                                    >
                                        {item}
                                    </Link>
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