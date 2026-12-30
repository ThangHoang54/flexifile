import React, { useState, useEffect } from "react";
import { Mail, Linkedin, Github } from "lucide-react";
import { sendWelcomeEmail } from "../../core/api/emailClient";
import { Link } from "react-router-dom";

const socialLinks = [
    { IconComp: Github, label: "GitHub Repository", url: "https://github.com/ThangHoang54/FlexiFile" },
    { IconComp: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/thanghoangm54" },
];

function Footer() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState(null);

    function validateEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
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

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-chassis text-white border-t border-chassis-line w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-chassis-line">
                    {/* Brand Column */}
                    <div className="md:col-span-4 space-y-3">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-white border border-chassis-line flex items-center justify-center p-1">
                                <img
                                    src="/FlexiFile-Logo.png"
                                    alt=""
                                    className="w-full h-full object-contain select-none pointer-events-none"
                                    aria-hidden="true"
                                />
                            </div>
                            <span className="font-display text-base font-bold text-white tracking-tight">
                                FlexiFile
                            </span>
                        </div>

                        <p className="text-xs text-chassis-muted leading-relaxed text-pretty max-w-sm">
                            Convert documents, images, audio, video, archives, and structured data with zero watermarks and automatic 30-minute deletion.
                        </p>

                        <div className="flex items-center gap-2 pt-1">
                            {socialLinks.map((item) => {
                                const SocialIcon = item.IconComp;
                                return (
                                    <a
                                        key={item.label}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`FlexiFile on ${item.label}`}
                                        className="w-8 h-8 rounded-lg bg-chassis-raised border border-chassis-line hover:border-accent-bright text-chassis-muted hover:text-white flex items-center justify-center transition-colors duration-150"
                                    >
                                        <SocialIcon className="w-4 h-4" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <nav aria-label="Footer navigation" className="md:col-span-4 grid grid-cols-2 gap-6">
                        <div>
                            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-3">
                                Navigate
                            </h2>
                            <ul className="space-y-2">
                                {[
                                    { label: "Home", to: "/" },
                                    { label: "Convert", to: "/convert" },
                                    { label: "Discover", to: "/discover" },
                                    { label: "Help", to: "/help" }
                                ].map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            to={item.to}
                                            className="text-xs text-chassis-muted hover:text-white transition-colors font-medium no-underline"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-3">
                                Resources
                            </h2>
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
                                            className="text-xs text-chassis-muted hover:text-white transition-colors font-medium no-underline"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>

                    {/* Newsletter Column */}
                    <div className="md:col-span-4">
                        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-2">
                            Release Updates
                        </h2>
                        <p className="text-xs text-chassis-muted leading-relaxed text-pretty mb-3">
                            Get notified when we add new formats or conversion tools.
                        </p>

                        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                            <label htmlFor="footer-email" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="footer-email"
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setStatus(null);
                                }}
                                placeholder="you@domain.com"
                                className="flex-1 min-w-0 rounded-lg bg-chassis-raised border border-chassis-line px-3 py-2 text-xs text-white placeholder:text-chassis-muted focus:border-accent-bright transition-colors"
                                aria-invalid={status === "error"}
                            />

                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent hover:bg-accent-dark px-4 py-2 text-xs font-semibold text-white btn-tactile transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                            >
                                <Mail className="w-3.5 h-3.5" />
                                <span>{status === "loading" ? "Sending..." : "Subscribe"}</span>
                            </button>
                        </form>

                        {status === "success" && (
                            <p className="text-xs text-emerald-300 font-medium mt-2">
                                Subscribed. Check your inbox for confirmation.
                            </p>
                        )}
                        {status === "error" && (
                            <p className="text-xs text-red-300 font-medium mt-2">
                                Please enter a valid email address.
                            </p>
                        )}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <p className="text-xs text-chassis-muted text-pretty">
                        © 2025–{currentYear} FlexiFile · Built by{" "}
                        <span className="whitespace-nowrap font-medium text-white">Hoang Minh Thang</span>
                    </p>

                    <div className="flex items-center gap-4">
                        {[
                            { label: "Privacy", to: "/privacy" },
                            { label: "Terms", to: "/terms" },
                            { label: "Security", to: "/security" }
                        ].map((item) => (
                            <Link
                                key={item.label}
                                to={item.to}
                                className="text-xs text-chassis-muted hover:text-white transition-colors font-medium no-underline"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
