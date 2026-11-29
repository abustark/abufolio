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
 * Full-bleed hero WebGL stage that mounts lazily post-LCP, tracks pointer
 * movement without React state updates, and pauses rendering when offscreen.
 */
export function HeroSignalStage({
    pointerRef,
}: {
    pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
    const { paletteConfig, theme, reducedMotion } = usePortfolio();
    const stageRef = useRef<HTMLDivElement>(null);
    const [shouldMount3D, setShouldMount3D] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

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
            const idleId = window.requestIdleCallback(mount, { timeout: 300 });
            return () => {
                cancelled = true;
                window.cancelIdleCallback(idleId);
            };
        }

        const timer = setTimeout(mount, 180);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [reducedMotion]);

    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
            { threshold: 0.02 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const staticBackdrop = (
        <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-60"
            style={{
                background:
                    'radial-gradient(ellipse 65% 55% at 72% 38%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)',
            }}
        />
    );

    return (
        <div ref={stageRef} className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            {staticBackdrop}
            {shouldMount3D && (
                <WebGLErrorBoundary fallback={null}>
                    <Suspense fallback={null}>
                        <div className="absolute inset-0 transition-opacity duration-700 opacity-100">
                            <HeroSignalCanvas
                                paletteConfig={paletteConfig}
                                theme={theme}
                                pointerRef={pointerRef}
                                isVisible={isVisible}
                            />
                        </div>
                    </Suspense>
                </WebGLErrorBoundary>
            )}
            {/* Bottom vignette fading seamlessly into the About section */}
            <div
                className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, transparent, var(--bg))',
                }}
            />
        </div>
    );
}
