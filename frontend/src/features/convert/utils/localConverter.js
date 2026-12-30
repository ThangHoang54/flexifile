/**
 * Browser-native instant converter for lightweight image and structured data pairs.
 * Runs 100% client-side with zero server upload and automatic fallback to backend on any unsupported pair.
 */

const LOCAL_IMAGE_SOURCES = new Set(['png', 'jpg', 'jpeg', 'webp', 'bmp', 'svg']);
const LOCAL_IMAGE_TARGETS = new Set(['png', 'jpg', 'webp']);

const LOCAL_DATA_PAIRS = new Set([
    'csv->json',
    'csv->tsv',
    'tsv->json',
    'tsv->csv',
    'json->csv',
    'json->ndjson',
    'ndjson->json',
    'ndjson->csv'
]);

export const isLocalImageTarget = (sourceExt, targetExt) => {
    const src = (sourceExt || '').toLowerCase();
    const dst = (targetExt || '').toLowerCase();
    return (
        LOCAL_IMAGE_SOURCES.has(src) &&
        LOCAL_IMAGE_TARGETS.has(dst) &&
        src !== dst &&
        !(src === 'jpeg' && dst === 'jpg')
    );
};

export const canConvertLocally = (sourceExt, targetExt) => {
    const src = (sourceExt || '').toLowerCase();
    const dst = (targetExt || '').toLowerCase();
    if (!src || !dst || src === dst) return false;

    if (LOCAL_IMAGE_SOURCES.has(src) && LOCAL_IMAGE_TARGETS.has(dst)) {
        return !(src === 'jpeg' && dst === 'jpg');
    }

    return LOCAL_DATA_PAIRS.has(`${src}->${dst}`);
};

const getImageMime = (ext) => {
    if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
    if (ext === 'webp') return 'image/webp';
    return 'image/png';
};

const loadImageFromFile = (file) =>
    new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            URL.revokeObjectURL(url);
            resolve(img);
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('Could not decode image in browser'));
        };
        img.src = url;
    });

const convertImageLocally = async (file, targetExt, { quality = 0.92, maxWidth = null } = {}) => {
    const img = await loadImageFromFile(file);
    const naturalW = img.naturalWidth || img.width;
    const naturalH = img.naturalHeight || img.height;

    if (!naturalW || !naturalH) {
        throw new Error('Invalid image dimensions');
    }

    let targetW = naturalW;
    let targetH = naturalH;

    const parsedMaxW = Number(maxWidth);
    if (Number.isFinite(parsedMaxW) && parsedMaxW >= 64 && naturalW > parsedMaxW) {
        const ratio = parsedMaxW / naturalW;
        targetW = Math.round(parsedMaxW);
        targetH = Math.max(1, Math.round(naturalH * ratio));
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Fill crisp white background when converting transparent formats to JPEG
    if (targetExt === 'jpg' || targetExt === 'jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
    }

    ctx.drawImage(img, 0, 0, targetW, targetH);

    const mime = getImageMime(targetExt);
    const clampedQuality = Math.min(1, Math.max(0.4, Number(quality) || 0.92));
    const encodeQuality = targetExt === 'png' ? undefined : clampedQuality;

    const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(
            (result) => {
                if (result) resolve(result);
                else reject(new Error('Browser failed to encode target image'));
            },
            mime,
            encodeQuality
        );
    });

    return { blob, width: targetW, height: targetH };
};

// RFC-4180-compatible delimited text parser (handles quoted fields, escaped quotes, embedded newlines)
const parseDelimited = (text, delimiter = ',') => {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const next = text[i + 1];

        if (inQuotes) {
            if (char === '"' && next === '"') {
                field += '"';
                i++;
            } else if (char === '"') {
                inQuotes = false;
            } else {
                field += char;
            }
        } else if (char === '"') {
            inQuotes = true;
        } else if (char === delimiter) {
            row.push(field);
            field = '';
        } else if (char === '\r' && next === '\n') {
            row.push(field);
            rows.push(row);
            row = [];
            field = '';
            i++;
        } else if (char === '\n' || char === '\r') {
            row.push(field);
            rows.push(row);
            row = [];
            field = '';
        } else {
            field += char;
        }
    }

    if (field.length > 0 || row.length > 0) {
        row.push(field);
        rows.push(row);
    }

    return rows.filter((r) => !(r.length === 1 && r[0] === ''));
};

const escapeDelimitedCell = (val, delimiter) => {
    if (val === null || val === undefined) return '';
    const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
    if (
        str.includes(delimiter) ||
        str.includes('"') ||
        str.includes('\n') ||
        str.includes('\r')
    ) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
};

const serializeDelimited = (rows, delimiter = ',') =>
    rows.map((r) => r.map((cell) => escapeDelimitedCell(cell, delimiter)).join(delimiter)).join('\n');

const rowsToObjects = (rows) => {
    if (rows.length === 0) return [];
    const headers = rows[0].map((h, idx) => (h.trim() ? h.trim() : `column_${idx + 1}`));
    return rows.slice(1).map((r) => {
        const obj = {};
        headers.forEach((key, idx) => {
            obj[key] = r[idx] !== undefined ? r[idx] : '';
        });
        return obj;
    });
};

const objectsToRows = (items) => {
    const arr = Array.isArray(items) ? items : [items];
    if (arr.length === 0) return [];

    if (typeof arr[0] !== 'object' || arr[0] === null || Array.isArray(arr[0])) {
        return [['value'], ...arr.map((v) => [v])];
    }

    const headerSet = new Set();
    arr.forEach((item) => {
        if (item && typeof item === 'object' && !Array.isArray(item)) {
            Object.keys(item).forEach((k) => headerSet.add(k));
        }
    });
    const headers = Array.from(headerSet);
    const dataRows = arr.map((item) =>
        headers.map((h) => (item && typeof item === 'object' ? item[h] : ''))
    );
    return [headers, ...dataRows];
};

const convertDataLocally = async (file, sourceExt, targetExt) => {
    const raw = await file.text();
    const pair = `${sourceExt}->${targetExt}`;

    let outputText = '';
    let mime = 'text/plain;charset=utf-8';

    if (pair === 'csv->json') {
        const objects = rowsToObjects(parseDelimited(raw, ','));
        outputText = JSON.stringify(objects, null, 2);
        mime = 'application/json;charset=utf-8';
    } else if (pair === 'csv->tsv') {
        outputText = serializeDelimited(parseDelimited(raw, ','), '\t');
        mime = 'text/tab-separated-values;charset=utf-8';
    } else if (pair === 'tsv->json') {
        const objects = rowsToObjects(parseDelimited(raw, '\t'));
        outputText = JSON.stringify(objects, null, 2);
        mime = 'application/json;charset=utf-8';
    } else if (pair === 'tsv->csv') {
        outputText = serializeDelimited(parseDelimited(raw, '\t'), ',');
        mime = 'text/csv;charset=utf-8';
    } else if (pair === 'json->csv') {
        const parsed = JSON.parse(raw);
        outputText = serializeDelimited(objectsToRows(parsed), ',');
        mime = 'text/csv;charset=utf-8';
    } else if (pair === 'json->ndjson') {
        const parsed = JSON.parse(raw);
        const arr = Array.isArray(parsed) ? parsed : [parsed];
        outputText = arr.map((item) => JSON.stringify(item)).join('\n');
        mime = 'application/x-ndjson;charset=utf-8';
    } else if (pair === 'ndjson->json') {
        const lines = raw
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean)
            .map((l) => JSON.parse(l));
        outputText = JSON.stringify(lines, null, 2);
        mime = 'application/json;charset=utf-8';
    } else if (pair === 'ndjson->csv') {
        const lines = raw
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean)
            .map((l) => JSON.parse(l));
        outputText = serializeDelimited(objectsToRows(lines), ',');
        mime = 'text/csv;charset=utf-8';
    } else {
        throw new Error(`Unsupported local pair: ${pair}`);
    }

    return { blob: new Blob([outputText], { type: mime }) };
};

/**
 * Executes a browser-native conversion and returns { blob, durationMs, width?, height? }.
 */
export const convertFileLocally = async (file, sourceExt, targetExt, options = {}) => {
    const src = (sourceExt || '').toLowerCase();
    const dst = (targetExt || '').toLowerCase();
    const startedAt = performance.now();

    const result = LOCAL_IMAGE_SOURCES.has(src)
        ? await convertImageLocally(file, dst, options)
        : await convertDataLocally(file, src, dst);

    const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
    return { ...result, durationMs };
};
