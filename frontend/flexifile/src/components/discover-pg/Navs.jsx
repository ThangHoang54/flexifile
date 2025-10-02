import React, { useState } from "react";

const Navs = () => {
  const [active, setActive] = useState("Active"); // track which tab is selected

  const navItems = [
    { label: "Active", href: "#" },
    { label: "Link 1", href: "#" },
    { label: "Link 2", href: "#" },
    { label: "Disabled", href: "#", disabled: true }
  ];

  return (
    <section className="top-16">
      <nav className="z-40 w-full bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center gap-x-4 py-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                disabled={item.disabled}
                onClick={() => !item.disabled && setActive(item.label)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    item.disabled
                      ? "text-gray-400 cursor-not-allowed"
                      : active === item.label
                      ? "bg-blue-600 text-white shadow-sm"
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