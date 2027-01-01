import React, { useState, useEffect } from "react";
import { Mail, Linkedin, Github, Coffee, ArrowUpRight } from "lucide-react";
import { sendWelcomeEmail } from "../../core/api/emailClient";
import { KOFI_HANDLE, LOCAL_SUPPORT_LABEL, openSupportModal } from "../../core/config/support";
import { Link } from "react-router-dom";

const popularConverters = [
    { label: "PDF to Word (DOCX)", to: "/convert/pdf-to-docx" },
    { label: "Word to PDF", to: "/convert/docx-to-pdf" },
    { label: "PNG to WebP", to: "/convert/png-to-webp" },
    { label: "JPG to PNG", to: "/convert/jpg-to-png" },
    { label: "MP4 to MP3", to: "/convert/mp4-to-mp3" },
    { label: "CSV to JSON", to: "/convert/csv-to-json" },
];

const resourceLinks = [
    { label: "Format Guides", to: "/discover" },
    { label: "FAQ & Support", to: "/help" },
    { label: "Privacy Policy", to: "/privacy" },
    { label: "Terms of Service", to: "/terms" },
    { label: "Security", to: "/security" },
];

const socialLinks = [
    {
        IconComp: Github,
        label: "GitHub Repository",
        handle: "ThangHoang54/FlexiFile",
        url: "https://github.com/ThangHoang54/FlexiFile"
    },
    {
        IconComp: Linkedin,
        label: "LinkedIn",
        handle: "Hoang Minh Thang",
        url: "https://www.linkedin.com/in/thanghoangm54"
    },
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
        <footer className="bg-chassis text-white border-t border-chassis-line w-full overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14">
                {/* Top Editorial Split: Brand + Release Updates | Resources + Open Source */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-chassis-line">
                    {/* Left Column (6 cols): Brand & Release Updates */}
                    <div className="lg:col-span-6 space-y-5">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-white border border-chassis-line flex items-center justify-center p-1 shrink-0">
                                <img
                                    src="/FlexiFile-Logo.webp"
                                    alt=""
                                    className="w-full h-full object-contain select-none pointer-events-none"
                                    aria-hidden="true"
                                />
                            </div>
                            <span className="font-display text-lg font-bold text-white tracking-tight">
                                FlexiFile
                            </span>
                        </div>

                        <p className="text-sm text-chassis-muted leading-relaxed text-pretty max-w-md">
                            Fast, private conversion across 73 formats. Lightweight image and data conversions run locally in your browser; server jobs purge automatically after 30 minutes.
                        </p>

                        {/* Release Updates Form */}
                        <div className="max-w-md pt-1">
                            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-2">
                                Release Updates
                            </h2>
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
                                    className="flex-1 min-w-0 rounded-2xl bg-chassis-raised border-2 border-chassis-line px-4 py-2.5 text-xs font-semibold text-white placeholder:text-chassis-muted focus:border-accent-bright transition-colors"
                                    aria-invalid={status === "error"}
                                />

                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs btn-duo-accent disabled:opacity-50 cursor-pointer shrink-0"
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

                    {/* Right Column (6 cols): Popular Converters, Resources & Open Source Links */}
                    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:pl-6">
                        <nav aria-label="Popular converters">
                            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-3.5">
                                Popular Converters
                            </h2>
                            <ul className="space-y-2.5">
                                {popularConverters.map((item) => (
                                    <li key={item.to}>
                                        <Link
                                            to={item.to}
                                            className="text-sm text-chassis-muted hover:text-white transition-colors font-medium no-underline"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <nav aria-label="Resources and legal">
                            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-3.5">
                                Resources &amp; Legal
                            </h2>
                            <ul className="space-y-2.5">
                                {resourceLinks.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            to={item.to}
                                            className="text-sm text-chassis-muted hover:text-white transition-colors font-medium no-underline"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div>
                            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-3.5">
                                Project &amp; Social
                            </h2>
                            <ul className="divide-y divide-chassis-line border-y border-chassis-line">
                                {socialLinks.map((item) => {
                                    const SocialIcon = item.IconComp;
                                    return (
                                        <li key={item.label}>
                                            <a
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group py-3 flex items-center justify-between gap-3 text-chassis-muted hover:text-white transition-colors no-underline"
                                            >
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <SocialIcon className="w-4 h-4 text-accent-bright shrink-0" />
                                                    <div className="min-w-0">
                                                        <p className="text-xs font-semibold text-white truncate">
                                                            {item.label}
                                                        </p>
                                                        <p className="font-mono text-xs text-chassis-muted truncate">
                                                            {item.handle}
                                                        </p>
                                                    </div>
                                                </div>
                                                <ArrowUpRight className="w-4 h-4 text-chassis-muted group-hover:text-white shrink-0 transition-colors" />
                                            </a>
                                        </li>
                                    );
                                })}
                                <li>
                                    <button
                                        type="button"
                                        onClick={() => openSupportModal('worldwide')}
                                        className="w-full group py-3 flex items-center justify-between gap-3 text-left text-chassis-muted hover:text-white transition-colors cursor-pointer"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <Coffee className="w-4 h-4 text-accent-bright shrink-0" aria-hidden="true" />
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold text-white truncate">
                                                    Support FlexiFile
                                                </p>
                                                <p className="font-mono text-xs text-chassis-muted truncate">
                                                    {KOFI_HANDLE} · {LOCAL_SUPPORT_LABEL}
                                                </p>
                                            </div>
                                        </div>
                                        <ArrowUpRight className="w-4 h-4 text-chassis-muted group-hover:text-white shrink-0 transition-colors" />
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Metadata Bar */}
                <div className="py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-chassis-muted">
                    <p className="text-pretty">
                        © 2025–{currentYear} FlexiFile · Built by{" "}
                        <span className="whitespace-nowrap font-medium text-white">Hoang Minh Thang</span>
                    </p>
                    <p className="font-mono text-xs text-chassis-muted">
                        73 formats · 163 conversion paths · Open source
                    </p>
                </div>

                {/* Giant Edge-to-Edge Closing Wordmark (footer.design / Leedlime sign-off) */}
                <div
                    aria-hidden="true"
                    className="pt-2 -mb-3 sm:-mb-5 lg:-mb-7 select-none pointer-events-none overflow-hidden"
                >
                    <p className="font-display font-bold text-[#6e6c66] tracking-[-0.05em] leading-[0.82] text-[20vw] lg:text-[11.5rem] text-center whitespace-nowrap">
                        FLEXIFILE<span className="text-accent-bright">.</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
