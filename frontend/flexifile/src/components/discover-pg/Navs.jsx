import React from "react";

const Navs = ({ active, onSelect }) => {
  const navItems = [
    { label: "General", key: "#", bg: "bg-red-600", text: "hover:text-red-700" },
    { label: "Document", key: "Document", bg: "bg-blue-600", text: "hover:text-blue-700" },
    { label: "Image", key: "Image", bg: "bg-orange-600", text: "hover:text-orange-700" },
    { label: "Media", key: "Media", bg: "bg-green-600", text: "hover:text-green-700" },
    { label: "Archive", key: "Archive", bg: "bg-gray-600", text: "hover:text-gray-700" }
  ];

  return (
    <section className="sticky top-16 bg-white z-40 border-b border-gray-200 shadow-sm">
      <nav className="w-full">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center gap-x-4 py-3">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => onSelect(item.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    active === item.key
                      ? `${item.bg} text-white shadow`
                      : `text-gray-500 hover:bg-gray-100 ${item.text}`
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </section>
  );
};

export default Navs;
