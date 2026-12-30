import React, { useState, useEffect, useCallback } from 'react';
import { Coffee, X } from 'lucide-react';
import {
    LOCAL_SUPPORT_LABEL,
    OPEN_SUPPORT_MODAL_EVENT,
    openSupportModal,
} from '../../core/config/support';

const STORAGE_KEY = 'flexifile_support_toast_dismissed_until';
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const SUPPORTED_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const INITIAL_DELAY_MS = 3500;
const AUTO_HIDE_MS = 12000;

const isCoolingDown = () => {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const until = Number(raw);
        return Number.isFinite(until) && Date.now() < until;
    } catch {
        return false;
    }
};

const setCooldown = (durationMs) => {
    try {
        window.localStorage.setItem(STORAGE_KEY, String(Date.now() + durationMs));
    } catch {
        // Ignore storage errors in restricted browsing modes
    }
};

const SupportToast = () => {
    const [visible, setVisible] = useState(false);

    const dismiss = useCallback((cooldownMs = DISMISS_COOLDOWN_MS) => {
        setVisible(false);
        setCooldown(cooldownMs);
    }, []);

    useEffect(() => {
        if (isCoolingDown()) return;

        const timer = window.setTimeout(() => {
            if (!isCoolingDown()) {
                setVisible(true);
            }
        }, INITIAL_DELAY_MS);

        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        const handleConversionComplete = () => {
            if (!isCoolingDown()) {
                setVisible(true);
            }
        };

        const handleModalOpen = () => {
            setVisible(false);
            setCooldown(DISMISS_COOLDOWN_MS);
        };

        window.addEventListener('flexifile:conversion-complete', handleConversionComplete);
        window.addEventListener(OPEN_SUPPORT_MODAL_EVENT, handleModalOpen);
        return () => {
            window.removeEventListener('flexifile:conversion-complete', handleConversionComplete);
            window.removeEventListener(OPEN_SUPPORT_MODAL_EVENT, handleModalOpen);
        };
    }, []);

    useEffect(() => {
        if (!visible) return;
        const autoHideTimer = window.setTimeout(() => {
            setVisible(false);
        }, AUTO_HIDE_MS);

        const onKeyDown = (e) => {
            if (e.key === 'Escape') dismiss();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.clearTimeout(autoHideTimer);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [visible, dismiss]);

    const handleOpenSupport = () => {
        dismiss(SUPPORTED_COOLDOWN_MS);
        openSupportModal('worldwide');
    };

    if (!visible) return null;

    return (
        <aside
            role="status"
            aria-live="polite"
            aria-label="Support FlexiFile"
            className="fixed bottom-20 sm:bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-40 animate-fade-in"
        >
            <div className="bg-chassis text-white border-2 border-chassis-line border-b-[5px] border-b-black rounded-2xl p-4 shadow-lg">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                        <Coffee className="w-4 h-4 text-accent-bright shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="min-w-0 space-y-1">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                                Support FlexiFile
                            </p>
                            <p className="text-xs text-chassis-muted leading-relaxed text-pretty">
                                No ads, no watermarks, no paywalls. A small tip via Ko-fi or {LOCAL_SUPPORT_LABEL} helps cover server costs.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => dismiss(DISMISS_COOLDOWN_MS)}
                        aria-label="Dismiss support notice"
                        className="p-1 rounded-lg text-chassis-muted hover:text-white transition-colors cursor-pointer shrink-0"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="mt-3 pt-3 border-t border-chassis-line flex items-center justify-between gap-2">
                    <button
                        type="button"
                        onClick={handleOpenSupport}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs btn-duo-accent cursor-pointer"
                    >
                        <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Support</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => dismiss(DISMISS_COOLDOWN_MS)}
                        className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-chassis-muted hover:text-white transition-colors cursor-pointer"
                    >
                        Maybe later
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default SupportToast;
