import React, { useState, useEffect } from "react";
import { FileText, Image, Film, Archive, Sparkles, Database } from "lucide-react";

const Navs = ({ active, onSelect }) => {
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
    { label: "General", key: "#", icon: Sparkles, bg: "bg-gradient-to-r from-red-500 to-red-600", border: "border-red-500", text: "text-red-600", hover: "hover:bg-red-50" },
    { label: "Document", key: "Document", icon: FileText, bg: "bg-gradient-to-r from-blue-500 to-blue-600", border: "border-blue-500", text: "text-blue-600", hover: "hover:bg-blue-50" },
    { label: "Image", key: "Image", icon: Image, bg: "bg-gradient-to-r from-orange-500 to-orange-600", border: "border-orange-500", text: "text-orange-600", hover: "hover:bg-orange-50" },
    { label: "Media", key: "Media", icon: Film, bg: "bg-gradient-to-r from-green-500 to-green-600", border: "border-green-500", text: "text-green-600", hover: "hover:bg-green-50" },
    { label: "Archive", key: "Archive", icon: Archive, bg: "bg-gradient-to-r from-gray-600 to-gray-700", border: "border-gray-600", text: "text-gray-600", hover: "hover:bg-gray-50" },
    { label: "Data", key: "Data", icon: Database, bg: "bg-gradient-to-r from-indigo-500 to-violet-600", border: "border-indigo-500", text: "text-indigo-500", hover: "hover:bg-gray-50" },
  ];

  return (
    <section className="sticky top-16 bg-gray-100 backdrop-blur-md z-40 shadow-sm">
      <nav className="w-full">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex justify-center items-center gap-2 py-2.5 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.key;

              return (
                <button
                  key={item.key}
                  onClick={() => onSelect(item.key)}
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
                    size={16} 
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