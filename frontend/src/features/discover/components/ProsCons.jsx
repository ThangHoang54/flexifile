import React from "react";
import { Check, X } from "lucide-react";

const ProsCons = ({ pros = [], cons = [] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
      {/* Pros Column */}
      <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white">
            <Check className="w-3 h-3" strokeWidth={2.5} />
          </span>
          <h4 className="font-bold text-xs sm:text-sm text-emerald-950">
            Strengths & Advantages
          </h4>
        </div>
        <ul className="space-y-2">
          {pros.map((pro, i) => (
            <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-snug">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Cons Column */}
      <div className="p-4 sm:p-5 rounded-xl bg-rose-50/60 border border-rose-200/80">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-600 text-white">
            <X className="w-3 h-3" strokeWidth={2.5} />
          </span>
          <h4 className="font-bold text-xs sm:text-sm text-rose-950">
            Limitations & Tradeoffs
          </h4>
        </div>
        <ul className="space-y-2">
          {cons.map((con, i) => (
            <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-snug">
              <X className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProsCons;
