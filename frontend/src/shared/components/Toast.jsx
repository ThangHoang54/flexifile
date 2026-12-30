import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

const Toast = ({ toast, onDismiss }) => {
    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => onDismiss(), toast.duration || 4500);
        return () => clearTimeout(timer);
    }, [toast, onDismiss]);

    if (!toast) return null;

    const tone = toast.tone || 'info';
    const Icon =
        tone === 'success' ? CheckCircle2 : tone === 'warning' ? AlertTriangle : Info;
    const iconColor =
        tone === 'success'
            ? 'text-emerald-400'
            : tone === 'warning'
            ? 'text-amber-300'
            : 'text-accent-bright';

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-50 animate-fade-in"
        >
            <div className="bg-chassis text-white border-2 border-chassis-line border-b-[5px] border-b-black rounded-2xl px-4 py-3 shadow-lg flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
                    <p className="text-xs sm:text-sm font-medium text-white truncate">
                        {toast.message}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onDismiss}
                    aria-label="Dismiss notification"
                    className="p-1 rounded text-chassis-muted hover:text-white transition-colors cursor-pointer shrink-0"
                >
                    <X className="w-3.5 h-3.5" />
                </button>
            </div>
        </div>
    );
};

export default Toast;
