import React, { useEffect, useRef } from 'react';

/**
 * ReactBits-inspired interactive architectural DotGrid canvas.
 * Renders crisp drafting dots that softly illuminate in Signal Vermilion near the cursor.
 * Respects prefers-reduced-motion and pauses animation when pointer is idle.
 */
const DotGrid = ({
    gap = 26,
    dotRadius = 1.25,
    proximity = 120,
    baseColor = 'rgba(22, 22, 21, 0.14)',
    activeRgb = [194, 65, 12],
    className = ''
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const pointer = { x: -9999, y: -9999, active: false };
        let width = 0;
        let height = 0;
        let rafId = null;

        const draw = () => {
            rafId = null;
            ctx.clearRect(0, 0, width, height);

            const cols = Math.ceil(width / gap) + 1;
            const rows = Math.ceil(height / gap) + 1;
            const offsetX = ((width - (cols - 1) * gap) / 2) % gap;
            const offsetY = ((height - (rows - 1) * gap) / 2) % gap;

            for (let r = 0; r < rows; r++) {
                const y = r * gap + offsetY;
                for (let c = 0; c < cols; c++) {
                    const x = c * gap + offsetX;
                    let radius = dotRadius;
                    let fill = baseColor;

                    if (pointer.active && !prefersReduced) {
                        const dx = x - pointer.x;
                        const dy = y - pointer.y;
                        const dist = Math.hypot(dx, dy);

                        if (dist < proximity) {
                            const ratio = 1 - dist / proximity;
                            const eased = ratio * ratio;
                            radius = dotRadius + eased * 1.35;
                            const alpha = 0.16 + eased * 0.68;
                            fill = `rgba(${activeRgb[0]}, ${activeRgb[1]}, ${activeRgb[2]}, ${alpha.toFixed(3)})`;
                        }
                    }

                    ctx.beginPath();
                    ctx.arc(x, y, radius, 0, Math.PI * 2);
                    ctx.fillStyle = fill;
                    ctx.fill();
                }
            }
        };

        const scheduleDraw = () => {
            if (rafId === null) {
                rafId = requestAnimationFrame(draw);
            }
        };

        const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            draw();
        };

        const handlePointerMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
            pointer.active =
                pointer.x >= -proximity &&
                pointer.x <= width + proximity &&
                pointer.y >= -proximity &&
                pointer.y <= height + proximity;
            scheduleDraw();
        };

        const handlePointerLeave = () => {
            pointer.active = false;
            pointer.x = -9999;
            pointer.y = -9999;
            scheduleDraw();
        };

        resize();
        window.addEventListener('resize', resize);
        if (!prefersReduced) {
            window.addEventListener('pointermove', handlePointerMove, { passive: true });
            window.addEventListener('pointerleave', handlePointerLeave);
        }

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerleave', handlePointerLeave);
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [gap, dotRadius, proximity, baseColor, activeRgb]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 pointer-events-none select-none ${className}`}
        />
    );
};

export default DotGrid;
