import React from 'react';

const LegalLayout = ({ title, intro, meta = [], items = [], footer }) => {
    return (
        <main className="screen-section bg-paper py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl w-full mx-auto animate-fade-in">
                {/* Header Row */}
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-line">
                    <div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight leading-[1.08] mb-2">
                            {title}
                        </h1>
                        <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed text-pretty">
                            {intro}
                        </p>
                    </div>

                    {meta.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {meta.map((line) => (
                                <span
                                    key={line}
                                    className="font-mono px-2.5 py-1 rounded-md bg-surface border border-line text-xs font-medium text-muted"
                                >
                                    {line}
                                </span>
                            ))}
                        </div>
                    )}
                </header>

                {/* Responsive 2-Column Editorial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {items.map((item, index) => {
                        const ItemIcon = item.icon;
                        return (
                            <section
                                key={item.title}
                                className={`bg-surface rounded-2xl border-2 border-line border-b-[5px] border-b-line-strong p-6 flex flex-col justify-between ${
                                    item.fullWidth ? 'md:col-span-2' : ''
                                }`}
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        {ItemIcon ? (
                                            <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-line text-ink flex items-center justify-center shrink-0">
                                                <ItemIcon className="w-4 h-4" />
                                            </div>
                                        ) : (
                                            <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-surface-subtle border border-line text-ink shrink-0">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                        )}
                                        <h2 className="text-base sm:text-lg font-bold text-ink">
                                            {item.title}
                                        </h2>
                                    </div>
                                    <p className="text-sm text-muted leading-relaxed text-pretty">
                                        {item.content}
                                    </p>
                                </div>
                                {item.extra && (
                                    <div className="mt-5 pt-4 border-t border-line">{item.extra}</div>
                                )}
                            </section>
                        );
                    })}
                </div>

                {footer && <div className="mt-6">{footer}</div>}
            </div>
        </main>
    );
};

export default LegalLayout;
