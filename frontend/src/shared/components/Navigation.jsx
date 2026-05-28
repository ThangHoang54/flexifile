import React, { useState, useEffect } from 'react';
import { Menu, X, Home, RefreshCw, Compass, HelpCircle } from "lucide-react";
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeNav, setActiveNav] = useState("Home");
    const location = useLocation(); // Track current route

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Automatically update activeNav whenever the route change
    useEffect(() => {
        if (location.pathname.startsWith("/convert")) setActiveNav("Convert");
        else if (location.pathname.startsWith("/discover")) setActiveNav("Discover");
        else if (location.pathname.startsWith("/help")) setActiveNav("Help");
        else setActiveNav("Home");
    }, [location.pathname]);

    const navItems = [
        { href: "/", label: "Home", icon: Home },
        { href: "/convert", label: "Convert", icon: RefreshCw },
        { href: "/discover", label: "Discover", icon: Compass },
        { href: "/help", label: "Help", icon: HelpCircle }
    ];

    const handleNavClick = (label) => {
        setActiveNav(label);
        closeMobileMenu();
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-gray-200 backdrop-blur-lg shadow-sm' 
                : 'bg-gray-100 backdrop-blur-md'
        }`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo - Compact */}
                    <Link 
                        to="/"
                        className="group flex items-center gap-2 cursor-pointer"
                        onClick={() => handleNavClick("Home")}
                    >
                        <div className="w-7 h-7 bg-gray rounded-lg flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                            <img src='/FlexiFile-Logo.png' className='select-none pointer-events-none' alt="FlexiFile Logo" />
                        </div>
                        <span className="text-lg font-bold text-black transition-all duration-300 group-hover:tracking-wider">
                            FlexiFile
                        </span>
                    </Link>

                    {/* Desktop Menu - Compact & Sleek */}
                    <div className="hidden md:flex items-center px-1 py-1 rounded-full bg-black/5 backdrop-blur-sm">
                        <div className="flex items-center gap-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeNav === item.label;
                                
                                return (
                                    <Link
                                        key={item.href}
                                        to={item.href}
                                        onClick={() => handleNavClick(item.label)}
                                        className={`
                                            relative px-4 py-2 text-xs font-semibold rounded-full
                                            flex items-center gap-1.5 transition-all duration-300
                                            group
                                            ${isActive 
                                                ? 'text-white bg-black shadow-md' 
                                                : 'text-gray-600 hover:text-black hover:bg-white/80'
                                            }
                                        `}
                                    >
                                        <Icon 
                                            size={14} 
                                            className={`transition-transform duration-300 ${
                                                isActive ? 'rotate-12' : 'group-hover:scale-110'
                                            }`} 
                                        />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile Menu Button - Compact */}
                    <button 
                        onClick={toggleMobileMenu} 
                        className="md:hidden p-2 text-gray-700 hover:text-black hover:bg-black/5 rounded-lg transition-all duration-300"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Menu - Compact */}
                <div className={`md:hidden transition-all duration-300 ease-out ${
                    isMobileMenuOpen 
                        ? 'max-h-64 opacity-100 mt-3' 
                        : 'max-h-0 opacity-0 overflow-hidden'
                }`}> 
                    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 space-y-1">
                        {navItems.map((item, index) => {
                            const Icon = item.icon;
                            const isActive = activeNav === item.label;
                            
                            return (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    onClick={() => handleNavClick(item.label)}
                                    className={`
                                        flex items-center gap-2.5 px-3 py-2 rounded-lg
                                        font-medium text-sm transition-all duration-300
                                        ${isActive 
                                            ? 'text-black bg-black/5' 
                                            : 'text-gray-700 hover:text-black hover:bg-gray-50'
                                        }
                                    `}
                                    style={{ 
                                        animationDelay: `${index * 40}ms`,
                                        animation: isMobileMenuOpen ? 'slideIn 0.25s ease-out forwards' : 'none'
                                    }}
                                >
                                    <Icon size={16} />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;