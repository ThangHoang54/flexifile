import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { heroData } from '../data/hero';
import { useLiveStats } from '../hooks/useLiveStats';
import Button from '../../../shared/components/Button';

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
    const { displayedCount } = useLiveStats();

    return (
        <section id="hero" className="bg-paper border-b border-line">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    {/* Left Column: Editorial Headline, Description & Primary CTAs */}
                    <div className="lg:col-span-7 animate-fade-in">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink tracking-tight leading-[1.06] text-balance mb-5">
                            {heroData.headline}
                        </h1>

                        <p className="text-base sm:text-lg text-muted leading-relaxed text-pretty max-w-2xl mb-8">
                            {heroData.description}
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
                            <Button to="/convert" variant="accent" size="lg">
                                <span>Start Converting</span>
                                <ArrowRight className="w-4 h-4" />
                            </Button>

                            <Button to="/discover" variant="secondary" size="lg">
                                <span>Browse Format Guides</span>
                            </Button>
                        </div>

                        {/* Horizontal Hairline Metrics Strip */}
                        <dl className="grid grid-cols-2 sm:grid-cols-4 border-t border-line pt-6 gap-y-5 gap-x-6">
                            {heroData.stats.map((stat) => {
                                const value =
                                    stat.label === "Files converted"
                                        ? formatLargeNumber(displayedCount)
                                        : stat.number;

                                return (
                                    <div key={stat.label}>
                                        <dt className="text-xs font-medium text-subtle mb-1">
                                            {stat.label}
                                        </dt>
                                        <dd className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight tabular-nums">
                                            {value}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                    </div>

                    {/* Right Column: Supported Domains Specification Ledger */}
                    <div className="lg:col-span-5 bg-surface border border-line rounded-xl overflow-hidden animate-fade-in">
                        <div className="px-5 py-3.5 bg-surface-subtle border-b border-line flex items-center justify-between">
                            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                                Format Domains
                            </h2>
                            <Link
                                to="/discover"
                                className="text-xs font-semibold text-accent hover:text-accent-dark hover:underline no-underline"
                            >
                                View all 73
                            </Link>
                        </div>

                        <ul className="divide-y divide-line">
                            {heroData.domains.map((domain) => (
                                <li key={domain.index}>
                                    <Link
                                        to={domain.to}
                                        className="group flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-surface-subtle/70 transition-colors no-underline"
                                    >
                                        <div className="flex items-baseline gap-3 min-w-0">
                                            <span className="font-mono text-xs font-semibold text-subtle tabular-nums shrink-0">
                                                {domain.index}
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-sm font-bold text-ink group-hover:text-accent transition-colors truncate">
                                                    {domain.name}
                                                </p>
                                                <p className="font-mono text-xs text-subtle truncate mt-0.5">
                                                    {domain.formats}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            <span className="font-mono text-xs font-medium text-muted">
                                                {domain.count}
                                            </span>
                                            <ArrowUpRight className="w-4 h-4 text-subtle group-hover:text-ink transition-colors" />
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
