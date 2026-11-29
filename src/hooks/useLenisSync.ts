import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolio } from './usePortfolioStore';

gsap.registerPlugin(ScrollTrigger);

/**
 * Synchronizes Lenis smooth scrolling with GSAP ScrollTrigger and updates
 * the top scroll-progress bar without React state re-renders.
 */
export function useLenisSync() {
    const { lenisRef, reducedMotion, setActiveSection, triggerHaptic } = usePortfolio();

    useEffect(() => {
        const progressEl = document.getElementById('scroll-progress-bar');
        const headerEl = document.getElementById('site-header');

        const syncScrollMetrics = () => {
            const scrollY = window.scrollY || document.documentElement.scrollTop;
            const total = document.documentElement.scrollHeight - window.innerHeight;
            const pct = total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
            if (progressEl) {
                progressEl.style.transform = `scaleX(${pct})`;
            }
            if (headerEl) {
                headerEl.classList.toggle('is-scrolled', scrollY > 24);
            }
        };

        if (reducedMotion) {
            lenisRef.current = null;
            const onNativeScroll = () => window.requestAnimationFrame(syncScrollMetrics);
            window.addEventListener('scroll', onNativeScroll, { passive: true });
            syncScrollMetrics();
            return () => window.removeEventListener('scroll', onNativeScroll);
        }

        const lenis = new Lenis({
            lerp: 0.085,
            smoothWheel: true,
            syncTouch: false,
            wheelMultiplier: 0.95,
        });
        lenisRef.current = lenis;

        lenis.on('scroll', () => {
            ScrollTrigger.update();
            syncScrollMetrics();
        });

        const tickerCallback = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);
        syncScrollMetrics();

        return () => {
            gsap.ticker.remove(tickerCallback);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, [lenisRef, reducedMotion]);

    // Section scroll-spy via IntersectionObserver (zero scroll-frame polling)
    useEffect(() => {
        let prevId: string | null = null;
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const id = entry.target.getAttribute('id');
                    if (!id) continue;
                    setActiveSection(id);
                    if (prevId !== null && prevId !== id) {
                        triggerHaptic([12, 35, 12]);
                    }
                    prevId = id;
                }
            },
            { rootMargin: '-32% 0px -52% 0px', threshold: 0 },
        );

        const sections = document.querySelectorAll('main section[id]');
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, [setActiveSection, triggerHaptic]);
}
