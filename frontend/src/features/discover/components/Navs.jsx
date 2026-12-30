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
        <div className="sticky top-16 bg-surface/95 backdrop-blur-md border-b-2 border-line z-40">
            <nav className="w-full" aria-label="Format categories">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-1.5 py-2.5 overflow-x-auto scrollbar-hide">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.key}
                                to={item.path}
                                end={item.path === "/discover"}
                                className={({ isActive }) =>
                                    `px-3.5 py-1.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider whitespace-nowrap border-2 transition-colors duration-100 no-underline shrink-0 ${
                                        isActive
                                            ? "bg-accent-soft text-accent border-accent/40"
                                            : "border-transparent text-muted hover:text-ink hover:bg-surface-subtle"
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
