import React, { useRef, useState } from 'react';

/**
 * ReactBits-inspired SpotlightCard.
 * Tracks pointer position to cast a subtle radial spotlight across dark chassis surfaces.
 */
const SpotlightCard = ({
    children,
    className = '',
    spotlightColor = 'rgba(251, 146, 60, 0.14)'
}) => {
    const cardRef = useRef(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className={`relative overflow-hidden ${className}`}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 70%)`
                }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
};

export default SpotlightCard;
