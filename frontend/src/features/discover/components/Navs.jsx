import React, { useState, useEffect } from "react";
import { NavLink } from 'react-router-dom';
import { FileText, Image, Film, Archive, Sparkles, Database } from "lucide-react";

const Navs = () => {
    const [isCompact, setIsCompact] = useState(false);

    useEffect(() => {
        const handleResize = () => {
        // Compact mode for small screens or narrow widths
        setIsCompact(window.innerWidth < 710); 
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const navItems = [
        { label: "General", key: "General", path: "/discover", icon: Sparkles, color: "text-red-600", bg: "bg-gradient-to-r from-red-500 to-red-600" },
        { label: "Document", key: "Document", path: "/discover/documents", icon: FileText, color: "text-blue-600", bg: "bg-gradient-to-r from-blue-500 to-blue-600" },
        { label: "Image", key: "Image", path: "/discover/images", icon: Image, color: "text-orange-600", bg: "bg-gradient-to-r from-orange-500 to-orange-600" },
        { label: "Media", key: "Media", path: "/discover/media", icon: Film, color: "text-green-600", bg: "bg-gradient-to-r from-green-500 to-green-600" },
        { label: "Archive", key: "Archive", path: "/discover/archives", icon: Archive, color: "text-gray-600", bg: "bg-gradient-to-r from-gray-600 to-gray-700" },
        { label: "Data", key: "Data", path: "/discover/data", icon: Database, color: "text-indigo-600", bg: "bg-gradient-to-r from-indigo-500 to-violet-600" },
    ];

    return (
        <section className="sticky bg-gray-100 backdrop-blur-sm border-b border-white/20 z-40 shadow-sm">
            <nav className="w-full">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="flex justify-center items-center gap-2 py-2.5 overflow-x-auto scrollbar-hide">
                        {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.key}
                                to={item.path}
                                end={item.path === "/discover"} 
                                onClick={() => onSelect?.(item.key)}
                                title={isCompact ? item.label : undefined}
                                className={({ isActive }) => `
                                    group relative px-4 py-2 rounded-full text-xs font-semibold
                                    transition-all duration-300 flex items-center gap-2 whitespace-nowrap
                                    ${isActive 
                                    ? `${item.bg} text-white shadow-lg scale-105 border-2 border-white` 
                                    : `text-gray-600 hover:text-black border-2 border-transparent hover:border-black/5` // Cleaned up inactive styling
                                    }
                                `}
                            >
                            {({ isActive }) => (
                                <>
                                <Icon 
                                    size={14} 
                                    className={`transition-transform duration-300 ${isActive ? 'scale-110 rotate-12' : 'group-hover:scale-110'}`}
                                />
                                {!isCompact && (
                                    <span className="relative">
                                    {item.label}
                                    {isActive && (
                                        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                    )}
                                    </span>
                                )}
                                </>
                            )}
                            </NavLink>
                        );
                        })}
                    </div>
                </div>
            </nav>
        </section>
    );
};

export default Navs;