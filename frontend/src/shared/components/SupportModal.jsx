import React, { useState, useEffect, useCallback } from 'react';
import { Coffee, Globe, QrCode, ArrowUpRight, Copy, Check, X } from 'lucide-react';
import {
    KOFI_URL,
    KOFI_HANDLE,
    VIETQR_BANK_ID,
    VIETQR_ACCOUNT_NO,
    VIETQR_ACCOUNT_NAME,
    VIETQR_IMAGE_URL,
    MOMO_QR_IMAGE_URL,
    HAS_VIETQR,
    HAS_MOMO,
    LOCAL_SUPPORT_LABEL,
    LOCAL_SUPPORT_DESCRIPTION,
    OPEN_SUPPORT_MODAL_EVENT,
} from '../../core/config/support';

const SupportModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('worldwide');
    const [localMethod, setLocalMethod] = useState(HAS_VIETQR ? 'vietqr' : 'momo');
    const [copiedField, setCopiedField] = useState(null);
    const [qrLoadError, setQrLoadError] = useState(false);

    const closeModal = useCallback(() => {
        setIsOpen(false);
        setCopiedField(null);
    }, []);

    useEffect(() => {
        const handleOpen = (e) => {
            const requestedTab = e?.detail?.tab;
            if (requestedTab === 'vietnam' || requestedTab === 'worldwide') {
                setActiveTab(requestedTab);
            }
            setQrLoadError(false);
            setIsOpen(true);
        };

        window.addEventListener(OPEN_SUPPORT_MODAL_EVENT, handleOpen);
        return () => window.removeEventListener(OPEN_SUPPORT_MODAL_EVENT, handleOpen);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKeyDown = (e) => {
            if (e.key === 'Escape') closeModal();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isOpen, closeModal]);

    const handleCopy = async (value, field) => {
        if (!value) return;
        try {
            await navigator.clipboard.writeText(value);
            setCopiedField(field);
            window.setTimeout(() => {
                setCopiedField((prev) => (prev === field ? null : prev));
            }, 2000);
        } catch {
            // Clipboard unavailable in insecure context
        }
    };

    if (!isOpen) return null;

    const showLocalToggle = HAS_VIETQR && HAS_MOMO;
    const activeQrUrl = localMethod === 'momo' && HAS_MOMO ? MOMO_QR_IMAGE_URL : VIETQR_IMAGE_URL;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="support-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-chassis/60 backdrop-blur-xs animate-fade-in"
            onClick={(e) => {
                if (e.target === e.currentTarget) closeModal();
            }}
        >
            <div className="w-full max-w-md bg-surface border-2 border-line border-b-[5px] border-b-line-strong rounded-2xl overflow-hidden shadow-xl">
                {/* Header */}
                <div className="px-5 py-4 flex items-center justify-between gap-3 border-b-2 border-line">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <Coffee className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                        <h2
                            id="support-modal-title"
                            className="text-base font-extrabold text-ink tracking-tight"
                        >
                            Support FlexiFile
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Close support dialog"
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-muted hover:text-ink hover:bg-surface-subtle transition-colors cursor-pointer shrink-0"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Method Tabs */}
                <div className="px-5 pt-4">
                    <div
                        role="tablist"
                        aria-label="Payment region"
                        className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-paper border-2 border-line"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === 'worldwide'}
                            onClick={() => setActiveTab('worldwide')}
                            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                                activeTab === 'worldwide'
                                    ? 'bg-accent-soft text-accent border-2 border-accent/40'
                                    : 'border-2 border-transparent text-muted hover:text-ink'
                            }`}
                        >
                            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Worldwide</span>
                        </button>

                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === 'vietnam'}
                            onClick={() => setActiveTab('vietnam')}
                            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                                activeTab === 'vietnam'
                                    ? 'bg-accent-soft text-accent border-2 border-accent/40'
                                    : 'border-2 border-transparent text-muted hover:text-ink'
                            }`}
                        >
                            <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{LOCAL_SUPPORT_LABEL}</span>
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="px-5 py-4 space-y-4">
                    {activeTab === 'worldwide' ? (
                        <div className="space-y-4">
                            <p className="text-xs sm:text-sm text-muted leading-relaxed text-pretty">
                                No ads, watermarks, or paywalls. Your tip helps cover server hosting and keeps all 73 formats free for everyone.
                            </p>

                            <div className="pt-3 border-t-2 border-line space-y-1.5 text-xs">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-subtle font-semibold">Ko-fi page</span>
                                    <span className="font-mono font-bold text-ink">{KOFI_HANDLE}</span>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-subtle font-semibold">Minimum tip</span>
                                    <span className="font-mono font-bold text-ink">$5 USD (Ko-fi default)</span>
                                </div>
                            </div>

                            <a
                                href={KOFI_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeModal}
                                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm btn-duo-accent no-underline"
                            >
                                <Coffee className="w-4 h-4" aria-hidden="true" />
                                <span>Tip on Ko-fi (from $5)</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <p className="text-xs sm:text-sm text-muted leading-relaxed text-pretty">
                                {LOCAL_SUPPORT_DESCRIPTION}
                            </p>

                            {showLocalToggle && (
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setQrLoadError(false);
                                            setLocalMethod('vietqr');
                                        }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider border-2 transition-colors cursor-pointer ${
                                            localMethod === 'vietqr'
                                                ? 'bg-accent-soft text-accent border-accent/40'
                                                : 'bg-paper text-muted border-line hover:text-ink'
                                        }`}
                                    >
                                        VietQR Bank
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setQrLoadError(false);
                                            setLocalMethod('momo');
                                        }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider border-2 transition-colors cursor-pointer ${
                                            localMethod === 'momo'
                                                ? 'bg-accent-soft text-accent border-accent/40'
                                                : 'bg-paper text-muted border-line hover:text-ink'
                                        }`}
                                    >
                                        MoMo QR
                                    </button>
                                </div>
                            )}

                            {activeQrUrl && !qrLoadError ? (
                                <div className="flex flex-col items-center gap-3 pt-2 border-t-2 border-line">
                                    <div
                                        onContextMenu={(e) => e.preventDefault()}
                                        onDragStart={(e) => e.preventDefault()}
                                        style={{ WebkitTouchCallout: 'none' }}
                                        className="bg-white p-2 rounded-xl border border-line select-none"
                                    >
                                        <img
                                            src={activeQrUrl}
                                            alt={
                                                localMethod === 'momo' && HAS_MOMO
                                                    ? 'MoMo QR code to support FlexiFile'
                                                    : 'VietQR bank transfer code to support FlexiFile'
                                            }
                                            draggable={false}
                                            onContextMenu={(e) => e.preventDefault()}
                                            onDragStart={(e) => e.preventDefault()}
                                            onError={() => setQrLoadError(true)}
                                            className="w-52 h-52 object-contain select-none pointer-events-none"
                                            loading="lazy"
                                        />
                                    </div>

                                    {localMethod !== 'momo' && VIETQR_ACCOUNT_NO && (
                                        <div className="w-full pt-3 border-t-2 border-line space-y-1.5 text-xs">
                                            {VIETQR_BANK_ID && (
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-subtle font-semibold">Bank</span>
                                                    <span className="font-mono font-bold text-ink">
                                                        {VIETQR_BANK_ID}
                                                    </span>
                                                </div>
                                            )}
                                            {VIETQR_ACCOUNT_NAME && (
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-subtle font-semibold">Account name</span>
                                                    <span className="font-bold text-ink">
                                                        {VIETQR_ACCOUNT_NAME}
                                                    </span>
                                                </div>
                                            )}
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-subtle font-semibold">Account number</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleCopy(VIETQR_ACCOUNT_NO, 'bank')}
                                                    className="inline-flex items-center gap-1.5 font-mono font-bold text-accent hover:text-accent-dark transition-colors cursor-pointer"
                                                >
                                                    <span>{VIETQR_ACCOUNT_NO}</span>
                                                    {copiedField === 'bank' ? (
                                                        <Check className="w-3.5 h-3.5 text-success" />
                                                    ) : (
                                                        <Copy className="w-3.5 h-3.5" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="pt-3 border-t-2 border-line space-y-2 text-xs text-muted">
                                    <p className="text-pretty">
                                        {qrLoadError
                                            ? 'Could not load the QR image right now. You can use Ko-fi instead.'
                                            : 'QR payment is not configured yet. You can use Ko-fi for worldwide support.'}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab('worldwide')}
                                        className="text-xs font-extrabold text-accent hover:text-accent-dark cursor-pointer"
                                    >
                                        Switch to Ko-fi
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SupportModal;
