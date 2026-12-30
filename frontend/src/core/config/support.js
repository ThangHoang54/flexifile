const DEFAULT_KOFI_URL = 'https://ko-fi.com/thanghoang54';

export const KOFI_URL =
    (import.meta.env.VITE_KOFI_URL || '').trim() || DEFAULT_KOFI_URL;

export const KOFI_HANDLE = (() => {
    try {
        const parsed = new URL(KOFI_URL);
        const path = parsed.pathname.replace(/^\/+|\/+$/g, '');
        return path ? `ko-fi.com/${path}` : parsed.host;
    } catch {
        return 'ko-fi.com';
    }
})();

const normalizeAssetUrl = (value) => {
    const trimmed = (value || '').trim();
    if (!trimmed) return '';
    if (/^(https?:|data:|\/)/i.test(trimmed)) return trimmed;
    return `/${trimmed.replace(/^(frontend\/)?public\//i, '')}`;
};

export const VIETQR_BANK_ID = (import.meta.env.VITE_VIETQR_BANK_ID || '').trim();
export const VIETQR_ACCOUNT_NO = (import.meta.env.VITE_VIETQR_ACCOUNT_NO || '').trim();
export const VIETQR_ACCOUNT_NAME = (import.meta.env.VITE_VIETQR_ACCOUNT_NAME || '').trim();
export const VIETQR_CUSTOM_IMAGE = normalizeAssetUrl(import.meta.env.VITE_VIETQR_IMAGE_URL);

export const VIETQR_IMAGE_URL = (() => {
    if (VIETQR_CUSTOM_IMAGE) return VIETQR_CUSTOM_IMAGE;
    if (!VIETQR_BANK_ID || !VIETQR_ACCOUNT_NO) return '';

    const params = new URLSearchParams({ addInfo: 'Support FlexiFile' });
    if (VIETQR_ACCOUNT_NAME) {
        params.set('accountName', VIETQR_ACCOUNT_NAME);
    }
    return `https://img.vietqr.io/image/${encodeURIComponent(VIETQR_BANK_ID)}-${encodeURIComponent(VIETQR_ACCOUNT_NO)}-compact2.png?${params.toString()}`;
})();

export const MOMO_QR_IMAGE_URL = normalizeAssetUrl(import.meta.env.VITE_MOMO_QR_URL);

export const HAS_VIETQR = Boolean(VIETQR_IMAGE_URL);
export const HAS_MOMO = Boolean(MOMO_QR_IMAGE_URL);

export const LOCAL_SUPPORT_LABEL =
    HAS_VIETQR && HAS_MOMO
        ? 'VietQR / MoMo'
        : HAS_MOMO
        ? 'MoMo QR'
        : HAS_VIETQR
        ? 'VietQR'
        : 'VietQR / MoMo';

export const LOCAL_SUPPORT_DESCRIPTION =
    HAS_MOMO && !HAS_VIETQR
        ? 'No ads or paywalls, and any amount helps cover server costs. Scan with MoMo for a zero-fee transfer.'
        : HAS_VIETQR && !HAS_MOMO
        ? 'No ads or paywalls, and any amount helps cover server costs. Scan with any Vietnamese banking app for a zero-fee transfer.'
        : 'No ads or paywalls, and any amount helps cover server costs. Scan with any Vietnamese banking app or MoMo for a zero-fee transfer.';

export const OPEN_SUPPORT_MODAL_EVENT = 'flexifile:open-support-modal';

export const openSupportModal = (initialTab = 'worldwide') => {
    window.dispatchEvent(
        new CustomEvent(OPEN_SUPPORT_MODAL_EVENT, { detail: { tab: initialTab } })
    );
};
