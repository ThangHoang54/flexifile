import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, CornerDownLeft, X } from 'lucide-react';
import { conversionOptions } from '../../features/convert/data/options';

const FEATURED_KEYS = [
    'pdf-to-docx',
    'heic-to-jpg',
    'mp4-to-mp3',
    'png-to-webp',
    'rar-to-zip',
    'xlsx-to-csv',
    'csv-to-parquet',
    'mov-to-mp4'
];

const allPaths = Object.entries(conversionOptions).flatMap(([sourceExt, options]) =>
    options.map((opt) => {
        const targetExt = opt.value.split('-to-')[1] || '';
        return {
            from: sourceExt,
            to: targetExt,
            value: opt.value,
            label: opt.label,
            searchText: `${sourceExt} ${targetExt} ${opt.label} ${opt.value}`.toLowerCase()
        };
    })
);

const featuredPaths = FEATURED_KEYS
    .map((key) => allPaths.find((item) => item.value === key))
    .filter(Boolean);

const CommandPalette = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef(null);
    const navigate = useNavigate();

    const results = useMemo(() => {
        const tokens = query
            .trim()
            .toLowerCase()
            .replace(/^\./, '')
            .split(/[\s→>-]+/)
            .filter(Boolean);

        if (tokens.length === 0) {
            return featuredPaths;
        }

        return allPaths
            .filter((item) => tokens.every((tok) => item.searchText.includes(tok)))
            .slice(0, 12);
    }, [query]);

    useEffect(() => {
        if (!isOpen) return;
        setQuery('');
        setActiveIndex(0);
        const timer = setTimeout(() => inputRef.current?.focus(), 10);
        return () => clearTimeout(timer);
    }, [isOpen]);

    useEffect(() => {
        setActiveIndex(0);
    }, [query]);

    const handleSelect = (item) => {
        if (!item) return;
        onClose();
        navigate(`/convert?from=${encodeURIComponent(item.from)}&to=${encodeURIComponent(item.to)}`);
    };

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((prev) =>
                    results.length > 0 ? (prev - 1 + results.length) % results.length : 0
                );
            } else if (e.key === 'Enter' && results[activeIndex]) {
                e.preventDefault();
                handleSelect(results[activeIndex]);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, results, activeIndex]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[60] bg-chassis/60 backdrop-blur-xs flex items-start justify-center px-4 pt-[12vh]"
            onClick={onClose}
            role="presentation"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Search conversion paths"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl bg-surface border-2 border-line-strong rounded-2xl shadow-[0_6px_0_#c2c8d0,0_20px_44px_-12px_rgba(22,22,21,0.35)] overflow-hidden animate-fade-in"
            >
                {/* Search Input Header */}
                <div className="flex items-center gap-3 px-4 py-3.5 bg-chassis text-white border-b border-chassis-line">
                    <Search className="w-4 h-4 text-accent-bright shrink-0" />
                    <label htmlFor="command-palette-input" className="sr-only">
                        Search 163 conversion paths
                    </label>
                    <input
                        id="command-palette-input"
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Type a format or pair (e.g. heic jpg, pdf docx, mp3)..."
                        className="flex-1 min-w-0 bg-transparent border-none outline-none focus:outline-none focus-visible:outline-none text-sm text-white placeholder:text-chassis-muted"
                        autoComplete="off"
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close search palette"
                        className="p-1 rounded-md text-chassis-muted hover:text-white hover:bg-chassis-raised transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Results List */}
                <div className="max-h-80 overflow-y-auto divide-y divide-line">
                    <div className="px-4 py-2 bg-paper text-xs font-mono font-semibold text-subtle flex items-center justify-between">
                        <span>{query.trim() ? 'Matching conversion paths' : 'Popular conversions'}</span>
                        <span>{results.length} shown</span>
                    </div>

                    {results.length > 0 ? (
                        results.map((item, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <button
                                    key={item.value}
                                    type="button"
                                    onMouseEnter={() => setActiveIndex(idx)}
                                    onClick={() => handleSelect(item)}
                                    className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                                        isActive ? 'bg-accent-soft text-ink' : 'bg-surface text-ink hover:bg-paper'
                                    }`}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 rounded bg-paper border border-line text-ink">
                                            .{item.from}
                                        </span>
                                        <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" />
                                        <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 rounded bg-chassis text-white">
                                            .{item.to}
                                        </span>
                                        <span className="text-xs text-muted truncate hidden sm:inline">
                                            {item.label}
                                        </span>
                                    </div>

                                    {isActive && (
                                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent shrink-0">
                                            <span>Open</span>
                                            <CornerDownLeft className="w-3.5 h-3.5" />
                                        </span>
                                    )}
                                </button>
                            );
                        })
                    ) : (
                        <div className="px-4 py-10 text-center text-sm text-muted">
                            No conversion path matches &ldquo;{query}&rdquo;.
                        </div>
                    )}
                </div>

                {/* Keyboard Hint Footer */}
                <div className="px-4 py-2.5 bg-paper border-t border-line flex items-center justify-between text-xs text-subtle font-mono">
                    <span>↑↓ navigate · Enter select · Esc close</span>
                    <span>163 paths indexed</span>
                </div>
            </div>
        </div>
    );
};

export default CommandPalette;
