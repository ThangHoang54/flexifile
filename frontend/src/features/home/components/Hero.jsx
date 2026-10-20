import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { heroData } from '../data/hero';
import { useLiveStats } from '../hooks/useLiveStats';

const statAccentColors = [
    'text-blue-600',
    'text-purple-600',
    'text-orange-500',
    'text-emerald-600'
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
    const { roles = [] } = heroData || {};
    const { displayedCount } = useLiveStats();

    // Zero-rerender typewriter: mutates only the text node inside typeRef
    useEffect(() => {
        const node = typeRef.current;
        if (!node || roles.length === 0) return;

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
            {/* Lightweight static grid pattern (zero GPU blur cost) */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

            <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 text-center flex flex-col justify-center">
                <div className="animate-fade-in-up" id="hero">
                    {/* Greeting Badge (Hero keeps all original elements) */}
                    <div className="mb-3.5 sm:mb-4">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-900 text-white rounded-full text-xs sm:text-sm font-semibold shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>{heroData.greeting} {heroData.name} · Free & Open Source</span>
                        </span>
                    </div>

                    {/* Product Name */}
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold mb-2.5 sm:mb-3 tracking-tight leading-tight text-slate-900">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role */}
                    <div className="h-10 sm:h-12 mb-3.5 sm:mb-4 flex items-center justify-center">
                        <h2 className="text-xl sm:text-3xl md:text-4xl font-semibold text-slate-700 tracking-tight">
                            Let’s{' '}
                            <span className="relative inline-block">
                                <span ref={typeRef} className="text-blue-600 font-bold">
                                    {roles[0]}
                                </span>
                                <span className="inline-block w-0.5 h-5 sm:h-7 ml-1 align-middle bg-blue-600 animate-pulse" />
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500 rounded-full" />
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
                                        ? 'bg-slate-900 text-white shadow-sm hover:bg-blue-600'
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
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-3xl mx-auto mb-6 p-4 sm:p-5 bg-white border border-slate-200/90 rounded-2xl shadow-xs">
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
