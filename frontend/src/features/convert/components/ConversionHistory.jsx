import React, { useState, useEffect } from 'react';
import { Download, Trash2, Zap, Server, X } from 'lucide-react';

const formatBytes = (bytes) => {
    if (!bytes && bytes !== 0) return '';
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${bytes} B`;
};

const formatRemaining = (expiresAt, now) => {
    if (!expiresAt) return null;
    const secs = Math.max(0, Math.floor((expiresAt - now) / 1000));
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${String(rem).padStart(2, '0')} left`;
};

const ConversionHistory = ({ items = [], onRemove, onClear }) => {
    const [now, setNow] = useState(() => Date.now());

    const hasServerItems = items.some((item) => item.engine === 'server' && item.expiresAt);

    useEffect(() => {
        if (!hasServerItems) return;
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, [hasServerItems]);

    if (items.length === 0) return null;

    return (
        <section
            aria-label="Session conversion history"
            className="mt-6 bg-surface border border-line rounded-xl panel-elevated overflow-hidden animate-fade-in"
        >
            <div className="px-5 py-3 bg-paper border-b border-line flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                        Session History
                    </h2>
                    <span className="font-mono text-xs text-subtle">
                        ({items.length})
                    </span>
                </div>
                <button
                    type="button"
                    onClick={onClear}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-danger transition-colors cursor-pointer"
                >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear all</span>
                </button>
            </div>

            <ul className="divide-y divide-line">
                {items.map((item) => {
                    const remaining = formatRemaining(item.expiresAt, now);
                    const isLocal = item.engine === 'local';
                    return (
                        <li
                            key={item.id}
                            className="px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
                        >
                            <div className="min-w-0 flex-1">
                                <p className="font-mono text-xs font-bold text-ink truncate">
                                    {item.filename}
                                </p>
                                <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted">
                                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-ink">
                                        {isLocal ? (
                                            <>
                                                <Zap className="w-3 h-3 text-accent" />
                                                <span>Local ({item.durationMs}ms)</span>
                                            </>
                                        ) : (
                                            <>
                                                <Server className="w-3 h-3 text-subtle" />
                                                <span>Server</span>
                                            </>
                                        )}
                                    </span>
                                    {item.outputSize ? (
                                        <span className="font-mono text-subtle">
                                            · {formatBytes(item.outputSize)}
                                        </span>
                                    ) : null}
                                    {remaining && (
                                        <span className="font-mono text-success tabular-nums">
                                            · {remaining}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <a
                                    href={item.url}
                                    download={item.filename}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-chassis hover:bg-accent text-white text-xs font-semibold transition-colors no-underline"
                                >
                                    <Download className="w-3.5 h-3.5" />
                                    <span>Download</span>
                                </a>
                                <button
                                    type="button"
                                    onClick={() => onRemove(item.id)}
                                    aria-label={`Remove ${item.filename} from history`}
                                    className="p-1.5 rounded-lg text-subtle hover:text-danger hover:bg-danger-soft transition-colors cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

export default ConversionHistory;
