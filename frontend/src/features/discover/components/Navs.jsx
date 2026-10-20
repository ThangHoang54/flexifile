import React from "react";
import { NavLink } from 'react-router-dom';
import { FileText, Image, Film, Archive, Compass, Database } from "lucide-react";

const navItems = [
    { label: "Overview", key: "General", path: "/discover", icon: Compass, activeClass: "bg-slate-900 text-white" },
    { label: "Documents", key: "Document", path: "/discover/documents", icon: FileText, activeClass: "bg-blue-600 text-white" },
    { label: "Images", key: "Image", path: "/discover/images", icon: Image, activeClass: "bg-purple-600 text-white" },
    { label: "Audio & Video", key: "Media", path: "/discover/media", icon: Film, activeClass: "bg-orange-500 text-white" },
    { label: "Archives", key: "Archive", path: "/discover/archives", icon: Archive, activeClass: "bg-emerald-600 text-white" },
    { label: "Data", key: "Data", path: "/discover/data", icon: Database, activeClass: "bg-indigo-600 text-white" },
];

const Navs = () => {
    return (
        <section className="sticky top-14 bg-white/95 border-b border-slate-200/80 z-40 shadow-2xs">
            <nav className="w-full" aria-label="Format categories">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex sm:justify-center items-center gap-1.5 sm:gap-2 py-2.5 overflow-x-auto scrollbar-hide">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.key}
                                    to={item.path}
                                    end={item.path === "/discover"}
                                    className={({ isActive }) => `
                                        group relative px-3.5 py-1.5 rounded-full text-xs font-semibold
                                        transition-colors duration-150 flex items-center gap-1.5 whitespace-nowrap no-underline shrink-0
                                        ${isActive
                                            ? `${item.activeClass} shadow-2xs`
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                        }
                                    `}
                                >
                                    <Icon size={14} className="shrink-0" />
                                    <span>{item.label}</span>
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
