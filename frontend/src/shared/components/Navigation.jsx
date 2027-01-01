import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Search, Github, Coffee } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Button from './Button';
import CommandPalette from './CommandPalette';
import { LOCAL_SUPPORT_LABEL, openSupportModal } from '../../core/config/support';

const navItems = [
    { href: '/', label: 'Home' },
    { href: '/convert', label: 'Convert' },
    { href: '/discover', label: 'Discover' },
    { href: '/help', label: 'Help' }
];

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isPaletteOpen, setIsPaletteOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            const next = window.scrollY > 8;
            setIsScrolled((prev) => (prev !== next ? next : prev));
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setIsPaletteOpen((prev) => !prev);
            } else if (e.key === 'Escape' && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isMobileMenuOpen]);

    return (
        <>
            <header
                className={`fixed top-0 inset-x-0 z-50 h-16 transition-colors duration-150 ${
                    isScrolled
                        ? 'bg-surface/95 backdrop-blur-md border-b-2 border-line'
                        : 'bg-paper/95 backdrop-blur-md border-b-2 border-line'
                }`}
            >
                <nav
                    aria-label="Primary navigation"
                    className="max-w-7xl h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
                >
                    {/* Brand */}
                    <Link
                        to="/"
                        className="flex items-center gap-2.5 no-underline shrink-0 group"
                        onClick={closeMobileMenu}
                    >
                        <div className="w-8 h-8 bg-white border border-line rounded-lg flex items-center justify-center p-1 shadow-2xs transition-transform duration-150 group-hover:scale-105">
                            <img
                                src="/FlexiFile-Logo.webp"
                                className="w-full h-full object-contain select-none pointer-events-none"
                                alt=""
                                width="24"
                                height="24"
                            />
                        </div>
                        <span className="font-display text-base font-bold text-ink tracking-tight">
                            FlexiFile
                        </span>
                    </Link>

                    {/* Desktop Navigation Links (Duolingo chunky active pill) */}
                    <div className="hidden md:flex items-center gap-1.5">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.href}
                                to={item.href}
                                end={item.href === '/'}
                                className={({ isActive }) =>
                                    `px-3.5 py-2 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all duration-100 no-underline border-2 ${
                                        isActive
                                            ? 'bg-accent-soft text-accent border-accent/40'
                                            : 'border-transparent text-muted hover:text-ink hover:bg-surface-subtle'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>

                    {/* Desktop Right Controls: Quiet Utilities + Single Primary 3D CTA */}
                    <div className="hidden md:flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => setIsPaletteOpen(true)}
                            aria-label="Search conversion paths (Ctrl+K)"
                            title="Search 163 conversion paths (Ctrl+K)"
                            className="h-10 inline-flex items-center gap-2 px-3 rounded-2xl bg-surface border-2 border-line hover:border-line-strong text-xs font-bold text-muted hover:text-ink transition-colors cursor-pointer"
                        >
                            <Search className="w-4 h-4 text-subtle shrink-0" />
                            <span className="hidden lg:inline">Search</span>
                            <kbd className="hidden lg:inline font-mono text-xs px-1.5 py-0.5 rounded-md bg-paper border border-line text-subtle">
                                Ctrl K
                            </kbd>
                        </button>

                        <a
                            href="https://github.com/ThangHoang54/FlexiFile"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View FlexiFile repository on GitHub"
                            title="View source on GitHub"
                            className="w-10 h-10 rounded-2xl text-muted hover:text-ink hover:bg-surface-subtle flex items-center justify-center transition-colors"
                        >
                            <Github className="w-4 h-4" />
                        </a>

                        <button
                            type="button"
                            onClick={() => openSupportModal('worldwide')}
                            aria-label={`Support FlexiFile on Ko-fi or ${LOCAL_SUPPORT_LABEL}`}
                            title="Support FlexiFile"
                            className="h-10 inline-flex items-center gap-1.5 px-3 rounded-2xl bg-surface border-2 border-line hover:border-accent/40 hover:bg-accent-soft text-xs font-bold text-muted hover:text-accent transition-colors cursor-pointer"
                        >
                            <Coffee className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                            <span className="hidden xl:inline">Support</span>
                        </button>

                        <Button
                            to="/convert"
                            variant="accent"
                            size="sm"
                            className="h-10 px-4"
                        >
                            <span>Convert</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                    </div>

                    {/* Mobile Actions */}
                    <div className="md:hidden flex items-center gap-1">
                        <button
                            type="button"
                            onClick={() => setIsPaletteOpen(true)}
                            className="w-10 h-10 flex items-center justify-center text-ink hover:bg-surface-subtle rounded-2xl transition-colors cursor-pointer"
                            aria-label="Search conversion paths"
                        >
                            <Search className="w-5 h-5" />
                        </button>
                        <button
                            type="button"
                            onClick={toggleMobileMenu}
                            className="w-10 h-10 flex items-center justify-center text-ink hover:bg-surface-subtle rounded-2xl transition-colors cursor-pointer"
                            aria-label="Toggle navigation menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu Drawer */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-surface border-b-2 border-line shadow-md animate-fade-in">
                        <div className="max-w-7xl mx-auto px-4 py-3 space-y-1.5">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.href}
                                    to={item.href}
                                    end={item.href === '/'}
                                    onClick={closeMobileMenu}
                                    className={({ isActive }) =>
                                        `block px-3.5 py-2.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider border-2 transition-colors no-underline ${
                                            isActive
                                                ? 'bg-accent-soft text-accent border-accent/40'
                                                : 'border-transparent text-muted hover:text-ink hover:bg-surface-subtle'
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                            <div className="pt-2.5 mt-2 border-t border-line space-y-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        closeMobileMenu();
                                        openSupportModal('worldwide');
                                    }}
                                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-paper border-2 border-line text-xs font-extrabold uppercase tracking-wider text-ink hover:border-accent/40 hover:bg-accent-soft hover:text-accent transition-colors cursor-pointer"
                                >
                                    <Coffee className="w-4 h-4 text-accent" aria-hidden="true" />
                                    <span>Support FlexiFile</span>
                                </button>
                                <Button
                                    to="/convert"
                                    variant="accent"
                                    size="md"
                                    className="w-full"
                                    onClick={closeMobileMenu}
                                >
                                    <span>Convert a File</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
        </>
    );
};

export default Navigation;
