import React from "react";

const SharedTimeline = ({ events = [] }) => {
    return (
        <div>
            <div className="mb-4">
                <h2 className="text-lg font-bold text-ink leading-tight">
                    Historical Milestones
                </h2>
            </div>

            <ol className="relative pl-5 border-l border-line space-y-5">
                {events.map((event, index) => (
                    <li key={index} className="relative">
                        <span
                            aria-hidden="true"
                            className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 bg-surface border-2 border-ink rounded-full"
                        />
                        <div className="flex flex-wrap items-baseline gap-2 mb-0.5">
                            <span className="font-mono text-xs font-semibold text-accent">
                                {event.year}
                            </span>
                            <h3 className="text-sm font-bold text-ink">
                                {event.title}
                            </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-muted leading-relaxed text-pretty">
                            {event.description}
                        </p>
                    </li>
                ))}
            </ol>
        </div>
    );
};

export default SharedTimeline;
