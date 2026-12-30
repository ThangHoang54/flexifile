import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
    { label: "Overview", key: "General", path: "/discover" },
    { label: "Documents", key: "Document", path: "/discover/documents" },
    { label: "Images", key: "Image", path: "/discover/images" },
    { label: "Audio & Video", key: "Media", path: "/discover/media" },
    { label: "Archives", key: "Archive", path: "/discover/archives" },
    { label: "Data", key: "Data", path: "/discover/data" },
];

const Navs = () => {
    return (
        <div className="sticky top-14 bg-surface/95 backdrop-blur-md border-b border-line z-40">
            <nav className="w-full" aria-label="Format categories">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.key}
                                to={item.path}
                                end={item.path === "/discover"}
                                className={({ isActive }) =>
                                    `relative px-3.5 py-3 text-xs whitespace-nowrap transition-colors duration-150 no-underline shrink-0 ${
                                        isActive
                                            ? "font-bold text-ink after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:bg-ink"
                                            : "font-medium text-muted hover:text-ink"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navs;
