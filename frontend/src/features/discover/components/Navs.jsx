import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import { FileText, Image, Film, Archive, Sparkles, Database } from "lucide-react";

const Navs = ({ active, onSelect }) => {
  const [isCompact, setIsCompact] = useState(false);
  const [currentTab, setCurrentTab] = useState(active || "General");
  const location = useLocation();
  const navigate = useNavigate();

  // Keep URL and active state in sync
  useEffect(() => {
    if (location.pathname.includes("/documents")) setCurrentTab("Document");
    else if (location.pathname.includes("/images")) setCurrentTab("Image");
    else if (location.pathname.includes("/media")) setCurrentTab("Media");
    else if (location.pathname.includes("/archives")) setCurrentTab("Archive");
    else if (location.pathname.includes("/data")) setCurrentTab("Data");
    else setCurrentTab("General"); // Default
  }, [location.pathname]);

  const handleSelect = (key, path) => {
    setCurrentTab(key);
    onSelect?.(key);
    navigate(path);
  }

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
              const isActive = currentTab === item.key;

              return (
                <button
                  key={item.key}
                  onClick={() => handleSelect(item.key, item.path)}
                  title={isCompact ? item.label : undefined} // Tooltip when text hidden
                  className={`
                    group relative px-4 py-2 rounded-full text-xs font-semibold
                    transition-all duration-300 flex items-center gap-2
                    whitespace-nowrap
                    ${isActive 
                      ? `${item.bg} text-white shadow-lg scale-105 border-2 border-white` 
                      : `${item.text} ${item.hover} border-2 ${item.border} border-opacity-0 hover:border-opacity-20`
                    }
                  `}
                >
                  <Icon 
                    size={14} 
                    className={`transition-transform duration-300 ${
                      isActive ? 'scale-110 rotate-12' : 'group-hover:scale-110'
                    }`}
                  />
                  
                  {/* Hide label on small screens */}
                  {!isCompact && (
                    <span className="relative">
                      {item.label}
                      {isActive && (
                        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </section>
  );
};

export default Navs;