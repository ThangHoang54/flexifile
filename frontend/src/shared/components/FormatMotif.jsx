import React from 'react';

/**
 * Bespoke geometric SVG visual motifs for each of FlexiFile's 5 format domains.
 * Designed in an industrial drafting style with crisp 1.5px strokes and Signal Vermilion accents.
 */
const FormatMotif = ({ category = 'documents', className = 'w-12 h-8', inverted = false }) => {
    const key = category.toLowerCase();
    const accent = inverted ? '#fb923c' : '#c2410c';

    if (key.includes('image')) {
        return (
            <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
                <rect x="4" y="5" width="56" height="30" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
                <path d="M12 13V9H16M52 13V9H48M12 27V31H16M52 27V31H48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                <circle cx="24" cy="17" r="3" fill={accent} />
                <path d="M14 29L26 20L35 26L43 18L50 29" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    }

    if (key.includes('audio') || key.includes('video') || key.includes('media')) {
        const bars = [
            { x: 8, h: 10 },
            { x: 14, h: 18 },
            { x: 20, h: 26 },
            { x: 26, h: 14 },
            { x: 32, h: 28, active: true },
            { x: 38, h: 20 },
            { x: 44, h: 24 },
            { x: 50, h: 12 },
            { x: 56, h: 16 }
        ];
        return (
            <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
                <line x1="4" y1="20" x2="60" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.25" />
                {bars.map((b) => (
                    <line
                        key={b.x}
                        x1={b.x}
                        y1={20 - b.h / 2}
                        x2={b.x}
                        y2={20 + b.h / 2}
                        stroke={b.active ? accent : 'currentColor'}
                        strokeWidth={b.active ? '2.5' : '1.75'}
                        strokeLinecap="round"
                    />
                ))}
            </svg>
        );
    }

    if (key.includes('archive')) {
        return (
            <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
                <rect x="6" y="6" width="52" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
                <line x1="32" y1="6" x2="32" y2="34" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                <rect x="27" y="10" width="5" height="3" fill="currentColor" />
                <rect x="32" y="15" width="5" height="3" fill={accent} />
                <rect x="27" y="20" width="5" height="3" fill="currentColor" />
                <rect x="32" y="25" width="5" height="3" fill={accent} />
                <path d="M13 20H21M43 20H51" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </svg>
        );
    }

    if (key.includes('data')) {
        return (
            <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
                <path d="M16 9C12 9 12 13 12 16C12 18 10 20 8 20C10 20 12 22 12 24C12 27 12 31 16 31" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <path d="M48 9C52 9 52 13 52 16C52 18 54 20 56 20C54 20 52 22 52 24C52 27 52 31 48 31" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <rect x="22" y="12" width="20" height="4" rx="1" fill={accent} />
                <rect x="22" y="19" width="14" height="3" rx="1" fill="currentColor" opacity="0.65" />
                <rect x="22" y="25" width="20" height="3" rx="1" fill="currentColor" opacity="0.35" />
            </svg>
        );
    }

    // Default: Documents
    return (
        <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
            <path d="M16 5H40L48 13V35H16V5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M40 5V13H48" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <line x1="22" y1="15" x2="34" y2="15" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <line x1="22" y1="21" x2="42" y2="21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
            <line x1="22" y1="27" x2="38" y2="27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        </svg>
    );
};

export default FormatMotif;
