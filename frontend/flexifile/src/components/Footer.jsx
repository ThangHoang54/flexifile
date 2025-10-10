import React, { useState, useEffect } from "react";
import { Mail, Linkedin, Facebook, Twitter, Instagram, Twitch, Slack, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import { sendWelcomeEmail } from "../hooks/emailJS"


function Footer() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState(null); // null | 'success' | 'error' | 'loading'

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
            await sendWelcomeEmail(email); // send welcome mail to user
            setStatus("success");
            setEmail("");
        } catch (err) {
            setStatus("error");
        }
    }

    useEffect(() => {
        // A status below subscribe will disappear after 5 seconds
        if (status) {
            const timer = setTimeout(() => setStatus(null), 5000); // 5 seconds
            return () => clearTimeout(timer);
        }
    }, [status]);

    return (
        <footer className="text-slate-700 border-t border-slate-200 w-full z-50 transition-all duration-300">
            <div className="max-w-6xl mx-auto px-6 py-4">
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
                >
                    {/* Brand + description */}
                    <div className="md:col-span-4">
                        <div className="flex items-center gap-3">
                            <img
                                src="/FlexiFile-Logo.png"
                                alt="FlexiFile"
                                className="w-10 h-10 object-contain rounded"
                                aria-hidden="true"
                            />
                            <div>
                                <h3 className="text-xl font-semibold text-slate-900">FlexiFile</h3>
                                <p className="text-sm text-slate-500">Fast, private file conversions — no paywalls, no watermarks.</p>
                            </div>
                        </div>

                        <p className="mt-6 text-sm text-slate-500">
                            Convert documents, images, audio and video quickly and securely. Files auto deleted after user downloads it.
                        </p>

                    </div>

                    {/* Links columns */}
                    <nav className="md:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
                        <div>
                            <h4 className="text-sm font-medium text-slate-900">Product</h4>
                            <ul className="mt-3 space-y-2 text-sm text-slate-600">
                                <li><a href="#" className="hover:text-slate-900">Converter</a></li>
                                <li><a href="#" className="hover:text-slate-900">Batch convert</a></li>
                                <li><a href="#" className="hover:text-slate-900">API</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-slate-900">Resources</h4>
                            <ul className="mt-3 space-y-2 text-sm text-slate-600">
                                <li><a href="#" className="hover:text-slate-900">Docs</a></li>
                                <li><a href="#" className="hover:text-slate-900">Blog</a></li>
                                <li><a href="#" className="hover:text-slate-900">Status</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-slate-900">Company</h4>
                            <ul className="mt-3 space-y-2 text-sm text-slate-600">
                                <li><a href="#" className="hover:text-slate-900">About</a></li>
                                <li><a href="#" className="hover:text-slate-900">Careers</a></li>
                                <li><a href="#" className="hover:text-slate-900">Contact</a></li>
                            </ul>
                        </div>
                    </nav>

                    {/* Newsletter / actions */}
                    <div className="md:col-span-3">
                        <h4 className="text-sm font-medium text-slate-900">Stay in the loop</h4>
                        <p className="mt-2 text-sm text-slate-500">Get product updates, tips, and occasional release notes.</p>

                        <form onSubmit={handleSubscribe} className="mt-4">
                            <label htmlFor="footer-email" className="sr-only">Email address</label>

                            <div className="flex gap-2">
                                <input
                                    id="footer-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
                                    placeholder="you@company.com"
                                    className="min-w-0 rounded-md border border-slate-200 px-3 py-2 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-transparent"
                                    aria-invalid={status === "error"}
                                />

                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-md border border-transparent bg-slate-900 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-200
                                    "
                                    aria-label="Subscribe to newsletter"
                                >
                                    <Mail className="w-4 h-4" />
                                    <span>Join</span>
                                </button>
                            </div>

                            <div className="mt-2 min-h-[1.25rem] text-sm">
                                {status === "success" && <p className="text-green-600">Thanks — please check your mail.</p>}
                                {status === "error" && <p className="text-rose-600">Please enter a valid email address.</p>}
                                {status === "loading" && <p className="text-slate-500">Subscribing…</p>}
                            </div>
                        </form>

                        <div className="mt-5 flex-wrap items-center gap-2 flex">
                            <a href="#" aria-label="Follow on LinkedIn" className="p-2 rounded-md hover:bg-slate-50 over:scale-110 hover:-translate-y-1">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" aria-label="Follow on Facebook" className="p-2 rounded-md hover:bg-slate-50 over:scale-110 hover:-translate-y-1">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" aria-label="Follow on Instagram" className="p-2 rounded-md hover:bg-slate-50 over:scale-110 hover:-translate-y-1">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" aria-label="Follow on Twitter" className="p-2 rounded-md hover:bg-slate-50 over:scale-110 hover:-translate-y-1">
                                <Youtube className="w-5 h-5" />
                            </a>
                            <a href="#" aria-label="Follow on Instagram" className="p-2 rounded-md hover:bg-slate-50 over:scale-110 hover:-translate-y-1">
                                <Slack className="w-5 h-5" />
                            </a>
                            <a href="#" aria-label="Follow on Instagram" className="p-2 rounded-md hover:bg-slate-50 over:scale-110 hover:-translate-y-1">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" aria-label="Follow on Twitter" className="p-2 rounded-md hover:bg-slate-50 over:scale-110 hover:-translate-y-1">
                                <Twitch className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </motion.div>

                <div className="my-6 w-full border-gray-100 sm:mx-auto lg:my-8 dark:border-gray-700"></div>
                {/* Bottom row */}
                <div className="mt-10 border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-500">©2025 - {new Date().getFullYear()} FlexiFile. All Rights Reeserved.</p>

                    <div className="flex items-center gap-4">
                        <a href="#" className="text-sm text-slate-600 hover:text-slate-900">Terms</a>
                        <a href="#" className="text-sm text-slate-600 hover:text-slate-900">Privacy</a>
                        <a href="#" className="text-sm text-slate-600 hover:text-slate-900">Security</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;