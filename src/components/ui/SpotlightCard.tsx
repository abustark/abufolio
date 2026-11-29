import React, { useCallback, useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLElement> {
    as?: 'article' | 'div' | 'section';
    tilt?: boolean;
    children: React.ReactNode;
}

/**
 * Hardware-friendly interactive card with cursor-tracked radial spotlight
 * (--spot-x / --spot-y) and optional subtle 3D tilt, updating CSS properties
 * directly via requestAnimationFrame without React re-renders.
 */
export function SpotlightCard({
    as: Tag = 'article',
    tilt = false,
    className = '',
    children,
    ...rest
}: SpotlightCardProps) {
    const cardRef = useRef<HTMLElement | null>(null);
    const rafRef = useRef<number | null>(null);

    const handlePointerMove = useCallback(
        (e: React.PointerEvent<HTMLElement>) => {
            if (e.pointerType !== 'mouse') return;
            const el = cardRef.current;
            if (!el) return;
            const clientX = e.clientX;
            const clientY = e.clientY;

            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => {
                const rect = el.getBoundingClientRect();
                const x = clientX - rect.left;
                const y = clientY - rect.top;
                el.style.setProperty('--spot-x', `${x}px`);
                el.style.setProperty('--spot-y', `${y}px`);

                if (tilt) {
                    const rx = ((y / rect.height) - 0.5) * -4;
                    const ry = ((x / rect.width) - 0.5) * 4;
                    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
                }
            });
        },
        [tilt],
    );

    const handlePointerLeave = useCallback(() => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        const el = cardRef.current;
        if (!el) return;
        if (tilt) {
            el.style.transform = '';
        }
    }, [tilt]);

    return (
        <Tag
            ref={cardRef as React.RefObject<never>}
            className={`surface-card ${className}`.trim()}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            {...rest}
        >
            {children}
        </Tag>
    );
}
