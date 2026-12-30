import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Button from './Button';

const navItems = [
    { href: '/', label: 'Home' },
    { href: '/convert', label: 'Convert' },
    { href: '/discover', label: 'Discover' },
    { href: '/help', label: 'Help' }
];

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
        if (!isMobileMenuOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setIsMobileMenuOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isMobileMenuOpen]);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 h-14 transition-colors duration-150 ${
                isScrolled
                    ? 'bg-surface/95 backdrop-blur-md border-b border-line shadow-2xs'
                    : 'bg-paper/95 backdrop-blur-md border-b border-line'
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
                    <div className="w-7 h-7 bg-chassis rounded-md flex items-center justify-center p-1 transition-transform duration-150 group-hover:scale-105">
                        <img
                            src="/FlexiFile-Logo.png"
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

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center h-full gap-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.href}
                            to={item.href}
                            end={item.href === '/'}
                            className={({ isActive }) =>
                                `relative h-full px-3.5 inline-flex items-center text-sm transition-colors duration-150 no-underline ${
                                    isActive
                                        ? 'font-semibold text-ink after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:bg-accent'
                                        : 'font-medium text-muted hover:text-ink'
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center shrink-0">
                    <Button to="/convert" variant="accent" size="sm">
                        <span>Start Converting</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={toggleMobileMenu}
                    className="md:hidden p-2 text-ink hover:bg-surface-subtle rounded-lg transition-colors cursor-pointer"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </nav>

            {/* Mobile Menu Drawer */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-surface border-b border-line shadow-md animate-fade-in">
                    <div className="max-w-7xl mx-auto px-4 py-3 space-y-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.href}
                                to={item.href}
                                end={item.href === '/'}
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    `block px-3 py-2.5 rounded-lg text-sm transition-colors no-underline ${
                                        isActive
                                            ? 'bg-chassis text-white font-semibold'
                                            : 'text-muted hover:text-ink hover:bg-surface-subtle font-medium'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                        <div className="pt-2.5 mt-2 border-t border-line">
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
    );
};

export default Navigation;
