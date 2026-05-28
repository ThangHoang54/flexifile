import { useState, useEffect, useRef } from 'react';
import { useGlobalState } from '../../../core/context/AppContext';

export const useLiveStats = () => {
    const { totalConversions } = useGlobalState();
    const [displayedCount, setDisplayedCount] = useState(0);
    const prevCountRef = useRef(0);

    /**
     * Tier 2 State Layer. Handles numeric layout count animation calculations.
     */
    useEffect(() => {
        const start = prevCountRef.current;
        const end = totalConversions;
        if (start === end) {
            setDisplayedCount(end);
            return;
        }

        const duration = 1000; 
        const frameRate = 30;
        const totalFrames = Math.round(duration / (1000 / frameRate));
        let frame = 0;

        const counter = setInterval(() => {
            frame++;
            const progress = Math.min(frame / totalFrames, 1);
            const eased = start + (end - start) * (1 - Math.pow(1 - progress, 3));
            setDisplayedCount(Math.floor(eased));

            if (frame >= totalFrames) {
                clearInterval(counter);
                prevCountRef.current = end;
                setDisplayedCount(end);
            }
        }, 1000 / frameRate);

        return () => clearInterval(counter);
    }, [totalConversions]);

    return { displayedCount };
};