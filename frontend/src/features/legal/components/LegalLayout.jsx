import React from 'react';

// Multi-category palette for legal/security cards so they don't all default to blue
const cardPalette = [
    { iconBox: 'bg-orange-50 border-orange-200 text-orange-600', numBox: 'bg-orange-500 text-white' },
    { iconBox: 'bg-purple-50 border-purple-200 text-purple-600', numBox: 'bg-purple-600 text-white' },
    { iconBox: 'bg-emerald-50 border-emerald-200 text-emerald-600', numBox: 'bg-emerald-600 text-white' },
    { iconBox: 'bg-indigo-50 border-indigo-200 text-indigo-600', numBox: 'bg-indigo-600 text-white' }
];

const LegalLayout = ({ title, intro, meta = [], items = [], footer }) => {
    return (
        <main className="screen-section bg-slate-50 py-8 sm:py-10 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-6xl w-full mx-auto animate-fade-in">
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
                    <div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-2">
                            {title}
                        </h1>
                        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                            {intro}
                        </p>
                    </div>

                    {meta.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {meta.map((line) => (
                                <span
                                    key={line}
                                    className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600 shadow-2xs"
                                >
                                    {line}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Responsive 2-Column Card Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    {items.map((item, index) => {
                        const ItemIcon = item.icon;
                        const palette = cardPalette[index % cardPalette.length];
                        return (
                            <div
                                key={item.title}
                                className={`bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs flex flex-col justify-between ${
                                    item.fullWidth ? 'md:col-span-2' : ''
                                }`}
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        {ItemIcon ? (
                                            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${palette.iconBox}`}>
                                                <ItemIcon className="w-4 h-4" />
                                            </div>
                                        ) : (
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${palette.numBox}`}>
                                                {String(index + 1).padStart(2, '0')}
                                            </div>
                                        )}
                                        <h2 className="text-base sm:text-lg font-bold text-slate-900">
                                            {item.title}
                                        </h2>
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                        {item.content}
                                    </p>
                                </div>
                                {item.extra && <div className="mt-4 pt-3 border-t border-slate-100">{item.extra}</div>}
                            </div>
                        );
                    })}
                </div>

                {footer && <div className="mt-5">{footer}</div>}
            </div>
        </main>
    );
};

export default LegalLayout;
