import React, { useState, useEffect } from 'react';

const IMAGE_EXTS = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp', 'svg', 'ico', 'avif']);
const AUDIO_EXTS = new Set(['mp3', 'wav', 'ogg', 'aac', 'm4a', 'flac', 'opus']);
const VIDEO_EXTS = new Set(['mp4', 'webm', 'mov']);
const TEXT_EXTS = new Set(['json', 'csv', 'tsv', 'md', 'mdx', 'txt', 'html', 'yaml', 'yml', 'xml', 'ndjson']);

const formatDuration = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return '';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
};

/**
 * Instant client-side preview & metadata inspector for uploaded files.
 * Renders as a flat hairline section (zero nested cards) inside the converter workspace.
 */
const FilePreview = ({ file, ext }) => {
    const normalizedExt = (ext || '').toLowerCase();
    const isImage = IMAGE_EXTS.has(normalizedExt);
    const isAudio = AUDIO_EXTS.has(normalizedExt);
    const isVideo = VIDEO_EXTS.has(normalizedExt);
    const isText = TEXT_EXTS.has(normalizedExt);

    const [objectUrl, setObjectUrl] = useState(null);
    const [dimensions, setDimensions] = useState(null);
    const [duration, setDuration] = useState(null);
    const [textSnippet, setTextSnippet] = useState('');

    useEffect(() => {
        setDimensions(null);
        setDuration(null);
        setTextSnippet('');

        if (!file) {
            setObjectUrl(null);
            return;
        }

        if (isImage || isAudio || isVideo) {
            const url = URL.createObjectURL(file);
            setObjectUrl(url);
            return () => URL.revokeObjectURL(url);
        }

        setObjectUrl(null);

        if (isText) {
            let cancelled = false;
            file.slice(0, 2048)
                .text()
                .then((raw) => {
                    if (cancelled) return;
                    const lines = raw.replace(/\r\n/g, '\n').split('\n').slice(0, 6);
                    setTextSnippet(lines.join('\n'));
                })
                .catch(() => {
                    if (!cancelled) setTextSnippet('');
                });
            return () => {
                cancelled = true;
            };
        }
    }, [file, isImage, isAudio, isVideo, isText]);

    if (!file || (!isImage && !isAudio && !isVideo && !isText)) {
        return null;
    }

    return (
        <div className="px-5 sm:px-6 py-4 border-t border-line bg-paper/60">
            <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-subtle">
                    Local Preview
                </span>
                <span className="font-mono text-xs text-muted">
                    {dimensions && `${dimensions.w} × ${dimensions.h} px`}
                    {dimensions && duration ? ' · ' : ''}
                    {duration ? formatDuration(duration) : ''}
                    {!dimensions && !duration && (file.type || `.${normalizedExt}`)}
                </span>
            </div>

            {isImage && objectUrl && (
                <div className="flex items-center justify-center bg-surface border border-line rounded-lg p-2 overflow-hidden">
                    <img
                        src={objectUrl}
                        alt={`Preview of ${file.name}`}
                        onLoad={(e) => {
                            if (e.currentTarget.naturalWidth && e.currentTarget.naturalHeight) {
                                setDimensions({
                                    w: e.currentTarget.naturalWidth,
                                    h: e.currentTarget.naturalHeight
                                });
                            }
                        }}
                        className="max-h-36 max-w-full object-contain rounded"
                    />
                </div>
            )}

            {isAudio && objectUrl && (
                <audio
                    controls
                    src={objectUrl}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    className="w-full h-9"
                />
            )}

            {isVideo && objectUrl && (
                <video
                    controls
                    muted
                    playsInline
                    src={objectUrl}
                    onLoadedMetadata={(e) => {
                        setDuration(e.currentTarget.duration);
                        if (e.currentTarget.videoWidth && e.currentTarget.videoHeight) {
                            setDimensions({
                                w: e.currentTarget.videoWidth,
                                h: e.currentTarget.videoHeight
                            });
                        }
                    }}
                    className="w-full max-h-44 rounded-lg bg-chassis object-contain"
                />
            )}

            {isText && textSnippet && (
                <pre className="font-mono text-xs text-ink bg-surface border border-line rounded-lg p-3 overflow-x-auto max-h-32 leading-relaxed">
                    {textSnippet}
                </pre>
            )}
        </div>
    );
};

export default FilePreview;
