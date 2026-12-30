import React, { useEffect, useState } from 'react';

/**
 * ReactBits-inspired CountUp with smooth easeOutCubic roll-up.
 * Respects prefers-reduced-motion and formats output via optional formatter.
 */
const CountUp = ({ to = 0, duration = 900, format = (n) => n.toLocaleString() }) => {
    const [value, setValue] = useState(0);

    useEffect(() => {
        const target = Number(to) || 0;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setValue(target);
            return;
        }

        let startTime = null;
        let rafId = null;

        const tick = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));

            if (progress < 1) {
                rafId = requestAnimationFrame(tick);
            }
        };

        rafId = requestAnimationFrame(tick);
        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [to, duration]);

    return <>{format(value)}</>;
};

export default CountUp;
