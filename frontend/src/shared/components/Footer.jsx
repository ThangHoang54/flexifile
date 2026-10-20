import React, { useState, useEffect } from "react";
import { Mail, Linkedin, Twitter, Instagram, Youtube, Github } from "lucide-react";
import { sendWelcomeEmail } from "../../core/api/emailClient";
import { Link } from 'react-router-dom';

const socialLinks = [
    { IconComp: Twitter, label: "Twitter", url: "#" },
    { IconComp: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/thanghoangm54" },
    { IconComp: Github, label: "GitHub", url: "https://github.com/ThangHoang54" },
    { IconComp: Youtube, label: "YouTube", url: "#" },
    { IconComp: Instagram, label: "Instagram", url: "#" },
];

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
            await sendWelcomeEmail(email);
            setStatus("success");
            setEmail("");
        } catch (err) {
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
        <footer className="bg-slate-100/80 border-t border-slate-200/90 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-6">
                    {/* Brand Section */}
                    <div className="md:col-span-4">
                        <div className="flex items-center gap-2.5 mb-2.5">
                            <div className="w-8 h-8 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shadow-2xs">
                                <img
                                    src="/FlexiFile-Logo.png"
                                    alt="FlexiFile"
                                    className="w-6 h-6 object-contain rounded select-none pointer-events-none"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900 tracking-tight leading-none">FlexiFile</h3>
                                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Fast. Private. Free.</p>
                            </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed mb-3.5 max-w-sm">
                            Convert documents, images, audio, video, archives, and structured data instantly with complete privacy.
                            No watermarks, no paywalls, no compromises.
                        </p>

                        <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[11px] font-medium text-slate-500 mr-1">Follow us</span>
                            {socialLinks.map((item) => {
                                const SocialIcon = item.IconComp;
                                return (
                                    <a
                                        key={item.label}
                                        href={item.url}
                                        target={item.url === "#" ? undefined : "_blank"}
                                        rel={item.url === "#" ? undefined : "noopener noreferrer"}
                                        onClick={(e) => {
                                            if (item.url === "#") e.preventDefault();
                                        }}
                                        aria-label={`Follow on ${item.label}`}
                                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-slate-900 hover:bg-slate-900 flex items-center justify-center transition-colors duration-150 shadow-2xs group"
                                    >
                                        <SocialIcon className="w-3.5 h-3.5 text-slate-600 group-hover:text-white transition-colors" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <nav className="md:col-span-5 grid grid-cols-2 gap-6">
                        <div>
                            <h4 className="text-xs font-bold text-slate-900 mb-2.5">Navigate</h4>
                            <ul className="space-y-2">
                                {["Home", "Convert", "Discover", "Help"].map((item) => (
                                    <li key={item}>
                                        <Link
                                            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                                            className="text-xs text-slate-600 hover:text-slate-900 transition-colors font-medium no-underline"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-slate-900 mb-2.5">Resources</h4>
                            <ul className="space-y-2">
                                {[
                                    { label: "Format Guides", to: "/discover" },
                                    { label: "FAQ & Support", to: "/help" },
                                    { label: "Privacy Policy", to: "/privacy" },
                                    { label: "Security", to: "/security" }
                                ].map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            to={item.to}
                                            className="text-xs text-slate-600 hover:text-slate-900 transition-colors font-medium no-underline"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>

                    {/* Newsletter Card */}
                    <div className="md:col-span-3">
                        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs">
                            <h4 className="text-sm font-bold text-slate-900 mb-1">Stay Updated</h4>
                            <p className="text-xs text-slate-600 mb-2.5">
                                Get tips, format updates, and new features.
                            </p>

                            <form onSubmit={handleSubscribe} className="space-y-2">
                                <input
                                    id="footer-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
                                    placeholder="your@email.com"
                                    className="w-full rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-slate-500 transition-colors"
                                    aria-invalid={status === "error"}
                                />

                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors disabled:opacity-50 cursor-pointer"
                                    aria-label="Subscribe to newsletter"
                                >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>{status === "loading" ? "Subscribing..." : "Subscribe"}</span>
                                </button>

                                {status === "success" && (
                                    <p className="text-[11px] text-emerald-600 font-medium">
                                        ✓ Check your inbox for confirmation
                                    </p>
                                )}
                                {status === "error" && (
                                    <p className="text-[11px] text-red-600 font-medium">
                                        Please enter a valid email address
                                    </p>
                                )}
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-2.5">
                    <p className="text-xs text-slate-500 text-center sm:text-left">
                        ©2025 to {new Date().getFullYear()} FlexiFile. All rights reserved. | Developed by Hoang Minh Thang
                    </p>

                    <div className="flex items-center gap-4">
                        {["Privacy", "Terms", "Security"].map((item, idx) => (
                            <React.Fragment key={item}>
                                {idx > 0 && <span className="text-slate-300">•</span>}
                                <Link
                                    to={`/${item.toLowerCase()}`}
                                    className="text-xs text-slate-600 hover:text-slate-900 transition-colors font-medium no-underline"
                                >
                                    {item}
                                </Link>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
