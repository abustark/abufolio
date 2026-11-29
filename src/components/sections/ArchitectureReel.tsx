import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Cpu, TerminalWindow } from '@phosphor-icons/react';
import { PROJECTS, type ProjectItem } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Isolated GSAP ScrollTrigger leaf component showcasing system architectures.
 * Never shares a component tree with Motion primitives; degrades cleanly into a
 * responsive horizontal/grid strip on mobile (<1024px) and under reduced motion.
 */
export function ArchitectureReel() {
    const { reducedMotion, setOpenProject, triggerHaptic } = usePortfolio();
    const scopeRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (reducedMotion || !stageRef.current || !trackRef.current) return;

            const mm = gsap.matchMedia();
            mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
                const track = trackRef.current;
                const stage = stageRef.current;
                if (!track || !stage) return;

                const getScrollDistance = () => Math.max(0, track.scrollWidth - stage.clientWidth);

                gsap.to(track, {
                    x: () => -getScrollDistance(),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: stage,
                        pin: true,
                        scrub: 0.7,
                        start: 'top 108px',
                        end: () => `+=${Math.max(480, getScrollDistance())}`,
                        invalidateOnRefresh: true,
                        anticipatePin: 1,
                    },
                });
            });

            // Keep ScrollTrigger offsets accurate when project filters/view-mode resize #work above
            let rafId = 0;
            const ro =
                typeof ResizeObserver !== 'undefined'
                    ? new ResizeObserver(() => {
                          window.cancelAnimationFrame(rafId);
                          rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
                      })
                    : null;
            if (ro && document.body) ro.observe(document.body);

            return () => {
                window.cancelAnimationFrame(rafId);
                ro?.disconnect();
                mm.revert();
            };
        },
        { scope: scopeRef, dependencies: [reducedMotion] },
    );

    const handleInspect = (project: ProjectItem) => {
        triggerHaptic(10);
        setOpenProject(project);
    };

    return (
        <div
            ref={scopeRef}
            className="mt-16 pt-12 border-t border-[var(--line)]"
            aria-label="Engineering architecture showcase reel"
        >
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)] mb-1.5 inline-flex items-center gap-2">
                        <Cpu size={15} weight="duotone" aria-hidden="true" />
                        <span>Architecture Deep-Dive Reel</span>
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                        How each deployed system guarantees reliability
                    </h3>
                </div>
                <span className="font-mono text-xs text-[var(--muted)]">
                    {reducedMotion ? 'Static engineering matrix' : 'Scroll to scrub · Desktop pinned reel'}
                </span>
            </div>

            <div
                ref={stageRef}
                className="overflow-x-auto lg:overflow-hidden pb-3 lg:pb-2 -mx-1 px-1"
            >
                <div
                    ref={trackRef}
                    className="grid grid-flow-col auto-cols-[84vw] sm:auto-cols-[380px] lg:flex lg:w-max gap-4 sm:gap-5 will-change-transform"
                >
                    {PROJECTS.map((project, index) => (
                        <article
                            key={project.id}
                            className="lg:w-[400px] shrink-0 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--shadow-sm)] flex flex-col justify-between gap-4 transition-colors hover:border-[var(--line-strong)]"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-3">
                                    <span className="font-mono text-[0.72rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                                        {String(index + 1).padStart(2, '0')} · {project.shortTitle}
                                    </span>
                                    <span className="font-mono text-[0.68rem] px-2 py-0.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)]">
                                        {project.domainBadge}
                                    </span>
                                </div>

                                <h4 className="font-display text-base sm:text-lg font-bold text-[var(--text)] mb-2">
                                    {project.categoryLabel}
                                </h4>
                                <p className="text-xs sm:text-[0.84rem] text-[var(--muted)] leading-relaxed">
                                    {project.focus}
                                </p>
                            </div>

                            <div className="pt-3 border-t border-[var(--line)] flex items-center justify-between gap-2">
                                <div className="flex flex-wrap gap-1.5">
                                    {project.metrics.slice(0, 2).map((metric) => (
                                        <span
                                            key={metric}
                                            className="font-mono text-[0.68rem] font-semibold px-2 py-0.5 rounded-md bg-[color-mix(in_srgb,var(--accent)_11%,transparent)] text-[var(--accent)]"
                                        >
                                            {metric}
                                        </span>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleInspect(project)}
                                    className="inline-flex items-center gap-1 shrink-0 font-mono text-xs font-bold text-[var(--text)] hover:text-[var(--accent)] cursor-pointer transition-colors"
                                >
                                    <TerminalWindow size={14} weight="duotone" aria-hidden="true" />
                                    <span>Notes</span>
                                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
