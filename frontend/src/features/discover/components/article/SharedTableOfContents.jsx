import React from "react";
import { ArrowRight } from "lucide-react";
import Button from "../../../../shared/components/Button";

const SharedTableOfContents = ({ items = [], activeId, onSelect }) => {
    return (
        <nav aria-label="Table of contents">
            <div className="bg-surface border-2 border-line border-b-[5px] border-b-line-strong rounded-2xl p-4">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-line">
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                        Directory
                    </h2>
                    <span className="font-mono text-xs font-medium text-subtle">
                        {items.length} sections
                    </span>
                </div>

                <ul className="space-y-1 max-h-80 overflow-y-auto pr-1">
                    {items.map((item, idx) => {
                        const isActive = activeId === item.id;
                        return (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => onSelect(item.id)}
                                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                                        isActive
                                            ? "bg-ink text-white font-semibold"
                                            : "text-muted hover:text-ink hover:bg-surface-subtle font-medium"
                                    }`}
                                >
                                    <span
                                        className={`font-mono text-xs tabular-nums shrink-0 ${
                                            isActive ? "text-white/75" : "text-subtle"
                                        }`}
                                    >
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span className="truncate">{item.label}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-4 pt-3 border-t border-line">
                    <Button to="/convert" variant="primary" size="sm" className="w-full">
                        <span>Open Converter</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default SharedTableOfContents;
