import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../../hooks/usePortfolioStore';

const HeroSignalCanvas = lazy(() => import('./HeroSignalCanvas'));

class WebGLErrorBoundary extends Component<
    { fallback: React.ReactNode; children: React.ReactNode },
    { hasError: boolean }
> {
    constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) return this.props.fallback;
        return this.props.children;
    }
}

function canUseWebGL(): boolean {
    try {
        const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
        if (nav.connection?.saveData) return false;
        const canvas = document.createElement('canvas');
        return Boolean(
            window.WebGLRenderingContext &&
                (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
        );
    } catch {
        return false;
    }
}

/**
 * Full-viewport fixed 3D WebGL stage that stays spatially active across all sections
 * on both desktop and mobile (responding to pointer, touch move, and scroll), while
 * still lazy-mounting post-LCP and honoring reduced-motion / saveData.
 */
export function HeroSignalStage({
    pointerRef,
}: {
    pointerRef?: React.MutableRefObject<{ x: number; y: number }>;
}) {
    const { paletteConfig, theme, reducedMotion } = usePortfolio();
    const internalPointerRef = useRef({ x: 0, y: 0 });
    const activePointerRef = pointerRef ?? internalPointerRef;
    const [shouldMount3D, setShouldMount3D] = useState(false);

    useEffect(() => {
        if (reducedMotion || !canUseWebGL()) {
            setShouldMount3D(false);
            return;
        }

        let cancelled = false;
        const mount = () => {
            if (!cancelled) setShouldMount3D(true);
        };

        if ('requestIdleCallback' in window) {
            const idleId = window.requestIdleCallback(mount, { timeout: 280 });
            return () => {
                cancelled = true;
                window.cancelIdleCallback(idleId);
            };
        }

        const timer = setTimeout(mount, 160);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [reducedMotion]);

    useEffect(() => {
        const onPointerMove = (e: PointerEvent) => {
            const w = window.innerWidth || 1;
            const h = window.innerHeight || 1;
            activePointerRef.current.x = (e.clientX / w) * 2 - 1;
            activePointerRef.current.y = -((e.clientY / h) * 2 - 1);
        };
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        return () => window.removeEventListener('pointermove', onPointerMove);
    }, [activePointerRef]);

    return (
        <div
            className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
            aria-hidden="true"
        >
            <div
                className="absolute inset-0 pointer-events-none opacity-70"
                style={{
                    background:
                        'radial-gradient(ellipse 68% 58% at 72% 34%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)',
                }}
            />
            {shouldMount3D && (
                <WebGLErrorBoundary fallback={null}>
                    <Suspense fallback={null}>
                        <div className="absolute inset-0 opacity-90">
                            <HeroSignalCanvas
                                paletteConfig={paletteConfig}
                                theme={theme}
                                pointerRef={activePointerRef}
                                isVisible
                            />
                        </div>
                    </Suspense>
                </WebGLErrorBoundary>
            )}
        </div>
    );
}
