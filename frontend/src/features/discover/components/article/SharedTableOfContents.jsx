import React from "react";
import { Link } from "react-router-dom";
import { List, ArrowRight } from "lucide-react";

const SharedTableOfContents = ({ items = [], activeId, onSelect, activeClass = "bg-slate-900 text-white" }) => {
  return (
    <nav className="font-sans" aria-label="Table of contents">
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <List className="w-4 h-4 text-slate-700" />
            <h3 className="font-bold text-xs text-slate-900">
              Format Directory
            </h3>
          </div>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
            {items.length}
          </span>
        </div>

        <ul className="space-y-1 max-h-80 overflow-y-auto pr-1 scrollbar-hide">
          {items.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer ${
                    isActive
                      ? `${activeClass} font-semibold shadow-2xs`
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <span className={`text-[11px] font-mono tabular-nums shrink-0 ${isActive ? "opacity-80" : "text-slate-400"}`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-3.5 pt-3 border-t border-slate-100">
          <Link
            to="/convert"
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors no-underline"
          >
            <span>Open File Converter</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default SharedTableOfContents;
