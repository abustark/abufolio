import { motion } from 'motion/react';
import { Briefcase, GraduationCap, MapPin } from '@phosphor-icons/react';
import { TIMELINE_ENTRIES } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

export function ExperienceSection() {
    const { reducedMotion } = usePortfolio();

    return (
        <section id="experience" aria-labelledby="experience-title" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="04 / experience"
                    sectionLabel="Experience & Education"
                    title="Experience & Education"
                    description="Enterprise data quality evaluation at Amazon and Master's degree in Computer Applications."
                />

                <div className="relative pl-8 sm:pl-14">
                    {/* Bottom-to-top animated SVG timeline wiggle track */}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 400"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute left-2 sm:left-4 top-3 bottom-3 h-[calc(100%-1.5rem)] w-6 text-[var(--line-strong)]"
                    >
                        <path
                            d="M12 396 C4 332, 20 268, 12 200 C4 132, 20 68, 12 4"
                            fill="none"
                            stroke="currentColor"
                            strokeOpacity="0.22"
                            strokeWidth="2"
                        />
                        <motion.path
                            d="M12 396 C4 332, 20 268, 12 200 C4 132, 20 68, 12 4"
                            fill="none"
                            stroke="var(--accent)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                        />
                    </svg>

                    <ol className="flex flex-col gap-6">
                        {TIMELINE_ENTRIES.map((entry, idx) => {
                            const Icon = entry.current ? Briefcase : GraduationCap;
                            return (
                                <motion.li
                                    key={entry.id}
                                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: idx * 0.08,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="relative"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="absolute -left-[2.15rem] sm:-left-[3.1rem] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--bg)] shadow-[0_0_16px_var(--accent-glow)]"
                                    >
                                        {entry.current ? (
                                            <span className="live-dot" />
                                        ) : (
                                            <span className="h-2 w-2 rounded-full bg-[var(--accent-cool)]" />
                                        )}
                                    </span>

                                    <SpotlightCard className="p-6 sm:p-7">
                                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                                            <div className="flex items-center gap-2.5">
                                                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--accent)]">
                                                    <Icon size={18} weight="duotone" aria-hidden="true" />
                                                </span>
                                                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)]">
                                                    {entry.title}
                                                </h3>
                                            </div>

                                            <span
                                                className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold px-3 py-1 rounded-full border ${
                                                    entry.current
                                                        ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-[var(--accent)]'
                                                        : 'border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)]'
                                                }`}
                                            >
                                                {entry.current && <span className="live-dot" aria-hidden="true" />}
                                                <span>{entry.period}</span>
                                            </span>
                                        </div>

                                        <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
                                            <MapPin size={14} weight="duotone" className="text-[var(--accent)]" aria-hidden="true" />
                                            <span>{entry.location}</span>
                                        </p>

                                        <p className="text-sm sm:text-[0.95rem] text-[var(--muted)] leading-relaxed">
                                            {entry.description}
                                        </p>
                                    </SpotlightCard>
                                </motion.li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}
