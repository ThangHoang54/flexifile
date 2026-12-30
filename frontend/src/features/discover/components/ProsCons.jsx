import React from "react";
import { Check, X } from "lucide-react";

const ProsCons = ({ pros = [], cons = [] }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-line">
            {/* Strengths */}
            <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-success mb-3">
                    Strengths &amp; Advantages
                </h3>
                <ul className="space-y-2">
                    {pros.map((pro, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted leading-snug"
                        >
                            <Check className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span>{pro}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Tradeoffs */}
            <div className="sm:border-l sm:border-line sm:pl-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-danger mb-3">
                    Limitations &amp; Tradeoffs
                </h3>
                <ul className="space-y-2">
                    {cons.map((con, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted leading-snug"
                        >
                            <X className="w-4 h-4 text-danger shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span>{con}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ProsCons;
