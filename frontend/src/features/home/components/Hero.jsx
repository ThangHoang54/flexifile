import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowDown,
    ArrowRight,
    Github,
    Linkedin,
    Mail,
    FileText,
    Image,
    Film,
    Archive,
    Database
} from 'lucide-react';
import { heroData } from '../data/hero';
import { useLiveStats } from '../hooks/useLiveStats';

const statAccentColors = [
    'text-blue-600',
    'text-purple-600',
    'text-orange-500',
    'text-emerald-600'
];

// Hex colors matching the 5 categories in heroData.roles order:
// 0: Documents (Blue), 1: Images (Purple), 2: Audio & Video (Orange), 3: Archives (Emerald), 4: Data (Indigo)
const roleHexColors = [
    '#2563eb',
    '#9333ea',
    '#ea580c',
    '#059669',
    '#4f46e5'
];

// 5 Background Category Shapes positioned around the Hero canvas
const categoryShapes = [
    {
        name: 'Documents',
        formats: '.PDF · .DOCX',
        Icon: FileText,
        position: 'top-8 left-4 sm:left-8 lg:top-12 lg:left-10 -rotate-6',
        cardBg: 'bg-white/90 border-blue-200/90 shadow-blue-500/5',
        iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
        tagText: 'text-blue-600',
        ringBorder: 'border-blue-300/40 bg-blue-100/25'
    },
    {
        name: 'Images',
        formats: '.PNG · .SVG · .RAW',
        Icon: Image,
        position: 'top-10 right-4 sm:right-8 lg:top-14 lg:right-10 rotate-6',
        cardBg: 'bg-white/90 border-purple-200/90 shadow-purple-500/5',
        iconBg: 'bg-purple-50 text-purple-600 border-purple-200/80',
        tagText: 'text-purple-600',
        ringBorder: 'border-purple-300/40 bg-purple-100/25'
    },
    {
        name: 'Archives',
        formats: '.ZIP · .7Z · .TAR',
        Icon: Archive,
        position: 'bottom-28 left-3 sm:left-6 lg:bottom-28 lg:left-14 rotate-3',
        cardBg: 'bg-white/90 border-emerald-200/90 shadow-emerald-500/5',
        iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
        tagText: 'text-emerald-600',
        ringBorder: 'border-emerald-300/40 bg-emerald-100/25'
    },
    {
        name: 'Audio & Video',
        formats: '.MP4 · .MP3 · .WAV',
        Icon: Film,
        position: 'bottom-32 right-3 sm:right-6 lg:bottom-32 lg:right-14 -rotate-3',
        cardBg: 'bg-white/90 border-orange-200/90 shadow-orange-500/5',
        iconBg: 'bg-orange-50 text-orange-600 border-orange-200/80',
        tagText: 'text-orange-600',
        ringBorder: 'border-orange-300/40 bg-orange-100/25'
    },
    {
        name: 'Data',
        formats: '.JSON · .CSV · .XLSX',
        Icon: Database,
        position: 'hidden md:flex top-1/2 -translate-y-1/2 right-4 lg:right-6 rotate-3',
        cardBg: 'bg-white/90 border-indigo-200/90 shadow-indigo-500/5',
        iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
        tagText: 'text-indigo-600',
        ringBorder: 'border-indigo-300/40 bg-indigo-100/25'
    }
];

const formatLargeNumber = (num) => {
    if (num >= 1_000_000_000_000)
        return (num / 1_000_000_000_000).toFixed(2).replace(/\.00$/, "") + "T";
    if (num >= 1_000_000_000)
        return (num / 1_000_000_000).toFixed(2).replace(/\.00$/, "") + "B";
    if (num >= 1_000_000)
        return (num / 1_000_000).toFixed(2).replace(/\.00$/, "") + "M";
    if (num >= 1_000)
        return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    return num.toLocaleString();
};

const Hero = () => {
    const typeRef = useRef(null);
    const cursorRef = useRef(null);
    const { roles = [] } = heroData || {};
    const { displayedCount } = useLiveStats();

    // Zero-rerender typewriter that also syncs the active category color
    useEffect(() => {
        const node = typeRef.current;
        const cursorNode = cursorRef.current;
        if (!node || roles.length === 0) return;

        const applyRoleColor = (idx) => {
            const hex = roleHexColors[idx % roleHexColors.length];
            node.style.color = hex;
            if (cursorNode) cursorNode.style.backgroundColor = hex;
        };

        applyRoleColor(0);

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            node.textContent = roles[0];
            return;
        }

        let roleIndex = 0;
        let charIndex = roles[0].length;
        let deleting = false;
        let timer;

        node.textContent = roles[0];

        const tick = () => {
            const currentRole = roles[roleIndex];
            if (!deleting) {
                charIndex++;
                node.textContent = currentRole.slice(0, charIndex);
                if (charIndex >= currentRole.length) {
                    deleting = true;
                    timer = setTimeout(tick, 1400);
                    return;
                }
            } else {
                charIndex--;
                node.textContent = currentRole.slice(0, charIndex);
                if (charIndex <= 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    applyRoleColor(roleIndex);
                }
            }
            timer = setTimeout(tick, deleting ? 55 : 105);
        };

        timer = setTimeout(() => {
            deleting = true;
            tick();
        }, 1400);

        return () => clearTimeout(timer);
    }, [roles]);

    const scrollToReview = () => {
        document.getElementById('feature')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative screen-section overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100/70 py-8 sm:py-10">
            {/* Subtle architectural grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

            {/* 5 Floating Category Background Shapes */}
            <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none select-none overflow-hidden" aria-hidden="true">
                {categoryShapes.map((shape) => {
                    const ShapeIcon = shape.Icon;
                    return (
                        <div
                            key={shape.name}
                            className={`absolute ${shape.position} flex items-center gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl border shadow-md ${shape.cardBg} opacity-45 sm:opacity-75 lg:opacity-90`}
                        >
                            {/* Geometric background ring behind each shape */}
                            <div className={` -z-10 absolute -inset-2 rounded-3xl border border-dashed ${shape.ringBorder}`} />
                            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 ${shape.iconBg}`}>
                                <ShapeIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5" strokeWidth={2.2} />
                            </div>
                            <div className="text-left pr-1">
                                <p className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
                                    {shape.name}
                                </p>
                                <p className={`text-[10px] font-mono font-semibold ${shape.tagText}`}>
                                    {shape.formats}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 text-center flex flex-col justify-center">
                <div className="animate-fade-in-up" id="hero">
                    {/* Product Name (Top pill removed as requested) */}
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-3 tracking-tight leading-tight text-slate-900">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role synced to the 5 category colors */}
                    <div className="h-10 sm:h-12 mb-4 flex items-center justify-center">
                        <h2 className="text-xl sm:text-3xl md:text-4xl font-semibold text-slate-700 tracking-tight">
                            Let’s{' '}
                            <span className="relative inline-block">
                                <span ref={typeRef} className="font-bold transition-colors duration-200" style={{ color: roleHexColors[0] }}>
                                    {roles[0]}
                                </span>
                                <span
                                    ref={cursorRef}
                                    className="inline-block w-0.5 h-5 sm:h-7 ml-1 align-middle animate-pulse"
                                    style={{ backgroundColor: roleHexColors[0] }}
                                />
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 via-purple-600 via-orange-500 to-emerald-600 rounded-full" />
                            </span>
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-6 max-w-2xl mx-auto leading-relaxed">
                        {heroData.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6 sm:mb-7">
                        {heroData.ctaButtons.map((button, index) => (
                            <Link
                                key={index}
                                to={button.href}
                                className={`group relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all duration-150 font-semibold text-sm no-underline ${
                                    button.variant === 'primary'
                                        ? 'bg-slate-900 text-white shadow-sm hover:bg-emerald-600'
                                        : 'bg-white border border-slate-300 text-slate-800 hover:border-slate-900 hover:bg-slate-50 shadow-2xs'
                                }`}
                            >
                                <span>{button.text}</span>
                                {button.variant === 'primary' && (
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Stats Card */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-3xl mx-auto mb-6 p-4 sm:p-5 bg-white/95 border border-slate-200/90 rounded-2xl shadow-xs">
                        {heroData.stats.map((stat, i) => {
                            const number =
                                stat.label === "Converted Files"
                                    ? formatLargeNumber(displayedCount)
                                    : stat.number;

                            return (
                                <div key={stat.label} className="text-center px-2 py-0.5">
                                    <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight mb-0.5 tabular-nums ${statAccentColors[i % statAccentColors.length]}`}>
                                        {number}
                                    </div>
                                    <div className="text-xs font-medium text-slate-500">
                                        {stat.label}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center justify-center gap-3 mb-5">
                        {heroData.socialLinks.map((social, index) => {
                            const IconComponent =
                                social.icon === 'Github'
                                    ? Github
                                    : social.icon === 'Linkedin'
                                    ? Linkedin
                                    : Mail;
                            return (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="group p-2.5 bg-white border border-slate-200/90 rounded-xl shadow-2xs hover:border-slate-400 transition-colors"
                                >
                                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600 group-hover:text-slate-900 transition-colors" />
                                </a>
                            );
                        })}
                    </div>

                    {/* Scroll Indicator */}
                    <div>
                        <button
                            type="button"
                            onClick={scrollToReview}
                            className="group inline-flex flex-col items-center text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                        >
                            <span className="text-xs font-semibold tracking-wide mb-1">
                                Explore Capabilities
                            </span>
                            <ArrowDown className="w-4 h-4 animate-bounce" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
