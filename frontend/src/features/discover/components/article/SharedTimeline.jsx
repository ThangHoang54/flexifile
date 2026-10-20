import React from "react";
import { Clock } from "lucide-react";

const SharedTimeline = ({ events = [], dotClass = "border-blue-600", badgeClass = "bg-blue-50 text-blue-700 border-blue-200" }) => {
  return (
    <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 font-sans">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
          <Clock className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
            Historical Milestones
          </h3>
          <p className="text-xs text-slate-500">
            Key moments that shaped these file standards
          </p>
        </div>
      </div>

      <div className="relative pl-5 sm:pl-6 border-l-2 border-slate-200 space-y-4">
        {events.map((event, index) => (
          <div key={index} className="relative">
            <div className={`absolute -left-[27px] sm:-left-[31px] top-1.5 w-3 h-3 bg-white border-2 ${dotClass} rounded-full`} />
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border ${badgeClass}`}>
                {event.year}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                {event.title}
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {event.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SharedTimeline;
