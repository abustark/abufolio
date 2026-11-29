import React, { useCallback, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { usePortfolio } from '../../hooks/usePortfolioStore';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLElement> {
    as?: 'article' | 'div' | 'section';
    tilt?: boolean;
    scrollDepth?: boolean;
    children: React.ReactNode;
}

/**
 * Spatial 3D SpotlightCard:
 * - Desktop: mouse-tracked radial spotlight + responsive ±6deg 3D tilt & specular sheen.
 * - Mobile & Desktop: scroll-linked 3D perspective pitch (`rotateX`) + depth lift (`scale`)
 *   and touch-drag micro-tilt so 3D UI stays tangible on every viewport.
 */
export function SpotlightCard({
    as = 'article',
    tilt = true,
    scrollDepth = true,
    className = '',
    children,
    onPointerMove,
    onPointerLeave,
    style,
    ...rest
}: SpotlightCardProps) {
    const { reducedMotion } = usePortfolio();
    const cardRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ['start end', 'end start'],
    });

    const scrollRotateX = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [8, 0, 0, -5]);
    const scrollScale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.965, 1, 1, 0.98]);

    const applyTiltTransform = useCallback((el: HTMLDivElement, clientX: number, clientY: number, isTouch: boolean) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = clientX - rect.left;
        const py = clientY - rect.top;
        el.style.setProperty('--spot-x', `${px}px`);
        el.style.setProperty('--spot-y', `${py}px`);

        if (!tilt || reducedMotion) return;
        const strength = isTouch ? 4.5 : 6.5;
        const rx = (((py / rect.height) - 0.5) * -strength).toFixed(2);
        const ry = (((px / rect.width) - 0.5) * strength).toFixed(2);
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    }, [reducedMotion, tilt]);

    const handlePointerMove = useCallback(
        (e: React.PointerEvent<HTMLElement>) => {
            const el = cardRef.current;
            if (el) {
                applyTiltTransform(el, e.clientX, e.clientY, e.pointerType !== 'mouse');
            }
            onPointerMove?.(e);
        },
        [applyTiltTransform, onPointerMove],
    );

    const handlePointerLeave = useCallback(
        (e: React.PointerEvent<HTMLElement>) => {
            const el = cardRef.current;
            if (el && tilt) {
                el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            }
            onPointerLeave?.(e);
        },
        [onPointerLeave, tilt],
    );

    const MotionTag =
        as === 'div' ? motion.div : as === 'section' ? motion.section : motion.article;

    return (
        <MotionTag
            ref={cardRef as React.RefObject<HTMLDivElement>}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onPointerUp={handlePointerLeave}
            style={{
                transformPerspective: 1100,
                transformStyle: 'preserve-3d',
                ...(scrollDepth && !reducedMotion
                    ? { rotateX: scrollRotateX, scale: scrollScale }
                    : {}),
                ...style,
            }}
            className={`surface-card will-change-transform ${className}`}
            {...(rest as Record<string, unknown>)}
        >
            {children}
        </MotionTag>
    );
}
