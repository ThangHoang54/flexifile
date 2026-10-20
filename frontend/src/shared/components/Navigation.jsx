import React, { useState, useEffect } from 'react';
import { Menu, X, Home, RefreshCw, Compass, HelpCircle, ArrowRight } from "lucide-react";
import { Link, NavLink } from 'react-router-dom';

const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/convert", label: "Convert", icon: RefreshCw },
    { href: "/discover", label: "Discover", icon: Compass },
    { href: "/help", label: "Help", icon: HelpCircle }
];

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            const next = window.scrollY > 16;
            setIsScrolled((prev) => (prev !== next ? next : prev));
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-colors duration-200 ${
                isScrolled
                    ? 'bg-white/95 border-b border-slate-200/90 shadow-2xs py-2.5'
                    : 'bg-slate-50/95 border-b border-slate-200/60 py-3'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Brand Logo */}
                    <Link
                        to="/"
                        className="group flex items-center gap-2.5 cursor-pointer no-underline"
                        onClick={closeMobileMenu}
                    >
                        <div className="w-8 h-8 bg-white border border-slate-200/90 rounded-xl flex items-center justify-center p-1 shadow-2xs transition-transform duration-200 group-hover:scale-105">
                            <img
                                src="/FlexiFile-Logo.png"
                                className="w-full h-full object-contain select-none pointer-events-none"
                                alt="FlexiFile Logo"
                                width="28"
                                height="28"
                            />
                        </div>
                        <span className="text-lg font-extrabold text-slate-900 tracking-tight">
                            FlexiFile
                        </span>
                    </Link>

                    {/* Desktop Pill Navigation */}
                    <div className="hidden md:flex items-center p-1 rounded-full bg-slate-100 border border-slate-200/80">
                        <div className="flex items-center gap-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink
                                        key={item.href}
                                        to={item.href}
                                        end={item.href === "/"}
                                        className={({ isActive }) => `
                                            relative px-4 py-1.5 text-xs font-semibold rounded-full
                                            flex items-center gap-1.5 transition-colors duration-150 group no-underline
                                            ${isActive
                                                ? 'text-white bg-slate-900 shadow-2xs'
                                                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                                            }
                                        `}
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <Icon
                                                    size={14}
                                                    className={isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-900'}
                                                />
                                                <span>{item.label}</span>
                                            </>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>

                    {/* Desktop Right Quick Action (Neutral Slate -> Emerald hover, not Documents Blue) */}
                    <div className="hidden md:flex items-center">
                        <Link
                            to="/convert"
                            className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-emerald-600 text-white text-xs font-semibold shadow-2xs transition-colors duration-150 no-underline"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover:bg-white transition-colors" />
                            <span>Start Converting</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={toggleMobileMenu}
                        className="md:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                        aria-label="Toggle menu"
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Menu Drawer */}
                <div
                    className={`md:hidden transition-all duration-200 ease-out ${
                        isMobileMenuOpen
                            ? 'max-h-96 opacity-100 mt-3 pb-2'
                            : 'max-h-0 opacity-0 overflow-hidden'
                    }`}
                >
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200/90 p-3 space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.href}
                                    to={item.href}
                                    end={item.href === "/"}
                                    onClick={closeMobileMenu}
                                    className={({ isActive }) => `
                                        flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-colors duration-150 no-underline
                                        ${isActive
                                            ? 'text-white bg-slate-900 shadow-2xs'
                                            : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                                        }
                                    `}
                                >
                                    <Icon size={16} />
                                    <span>{item.label}</span>
                                </NavLink>
                            );
                        })}
                        <div className="pt-2 mt-2 border-t border-slate-100">
                            <Link
                                to="/convert"
                                onClick={closeMobileMenu}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm shadow-2xs transition-colors no-underline"
                            >
                                <span>Convert a File Now</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
