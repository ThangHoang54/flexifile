import React from "react";

const Navs = ({ active, onSelect }) => {
  const navItems = [
    { label: "General", key: "#" },
    { label: "Document", key: "Document" },
    { label: "Image", key: "Image" },
    { label: "Media", key: "Media" },
    { label: "Archive", key: "Archive" }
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
                      ? "bg-blue-600 text-white shadow"
                      : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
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
