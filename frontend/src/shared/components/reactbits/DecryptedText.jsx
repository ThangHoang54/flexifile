import React, { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-';

/**
 * ReactBits-inspired DecryptedText.
 * Scrambles monospace engine readouts briefly before locking onto the target text.
 */
const DecryptedText = ({ text = '', className = '' }) => {
    const [display, setDisplay] = useState(text);

    useEffect(() => {
        if (!text || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDisplay(text);
            return;
        }

        let iteration = 0;
        const stepMs = 24;
        const timer = setInterval(() => {
            setDisplay(
                text
                    .split('')
                    .map((char, idx) => {
                        if (char === ' ') return ' ';
                        if (idx < iteration) return text[idx];
                        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                    })
                    .join('')
            );
            iteration += 1.25;
            if (iteration >= text.length) {
                clearInterval(timer);
                setDisplay(text);
            }
        }, stepMs);

        return () => clearInterval(timer);
    }, [text]);

    return <span className={className}>{display}</span>;
};

export default DecryptedText;
