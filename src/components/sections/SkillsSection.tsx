import { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, ChartBar, Database, ShieldCheck, Sparkle, X } from '@phosphor-icons/react';
import { SKILL_CARDS } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

const CARD_ICONS = {
    analytics: ChartBar,
    ml: Brain,
    db: Database,
    quality: ShieldCheck,
} as const;

export function SkillsSection() {
    const {
        highlightedSkill,
        setHighlightedSkill,
        scrollToTarget,
        reducedMotion,
        showToast,
        triggerHaptic,
    } = usePortfolio();

    const [pinnedSkill, setPinnedSkill] = useState<string | null>(null);

    const handleSkillHover = (tool: string | null) => {
        if (pinnedSkill) return;
        setHighlightedSkill(tool);
    };

    const handleSkillClick = (tool: string) => {
        triggerHaptic(10);
        if (pinnedSkill === tool) {
            setPinnedSkill(null);
            setHighlightedSkill(null);
            return;
        }
        setPinnedSkill(tool);
        setHighlightedSkill(tool);
        showToast(`Highlighting projects using ${tool}`, 'Skill');
        scrollToTarget('#work');
    };

    return (
        <section id="skills" className="relative py-20 sm:py-24 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="03 · CAPABILITIES"
                    sectionLabel="Data, Modeling & Systems Stack"
                    title="Core technical capabilities verified in production."
                    description="Hover any tool badge to illuminate matching deployments above, or click a capability to jump straight to its live implementations."
                    stickyRight={
                        pinnedSkill ? (
                            <button
                                type="button"
                                onClick={() => {
                                    setPinnedSkill(null);
                                    setHighlightedSkill(null);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] px-3 py-1 font-mono text-[0.72rem] font-semibold text-[var(--accent)] cursor-pointer"
                            >
                                <span>Filter: {pinnedSkill}</span>
                                <X size={12} weight="bold" aria-hidden="true" />
                            </button>
                        ) : (
                            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-[var(--muted)]">
                                <Sparkle size={13} weight="duotone" className="text-[var(--accent)]" aria-hidden="true" />
                                <span>Click badge to highlight projects</span>
                            </span>
                        )
                    }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SKILL_CARDS.map((card, idx) => {
                        const Icon = CARD_ICONS[card.id as keyof typeof CARD_ICONS] ?? ChartBar;
                        return (
                            <motion.div
                                key={card.id}
                                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.16 }}
                                transition={{ duration: 0.44, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <SpotlightCard tilt className="h-full p-6 sm:p-7 flex flex-col justify-between gap-5">
                                    <div>
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                            <div className="flex items-center gap-2.5">
                                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]">
                                                    <Icon size={20} weight="duotone" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <p className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                                                        {card.index}
                                                    </p>
                                                    <p className="text-xs text-[var(--muted)]">{card.domain}</p>
                                                </div>
                                            </div>
                                            <span className="font-mono text-[0.7rem] font-semibold px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--text)]">
                                                {card.pill}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)] mb-2.5">
                                            {card.title}
                                        </h3>

                                        <p className="text-sm text-[var(--muted)] leading-relaxed">
                                            {card.summary}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-[var(--line)] flex flex-wrap gap-2">
                                        {card.tools.map((tool) => {
                                            const active = highlightedSkill === tool;
                                            return (
                                                <button
                                                    key={tool}
                                                    type="button"
                                                    onMouseEnter={() => handleSkillHover(tool)}
                                                    onMouseLeave={() => handleSkillHover(null)}
                                                    onFocus={() => handleSkillHover(tool)}
                                                    onBlur={() => handleSkillHover(null)}
                                                    onClick={() => handleSkillClick(tool)}
                                                    aria-pressed={pinnedSkill === tool}
                                                    className={`rounded-full border px-3 py-1 font-mono text-xs font-medium cursor-pointer transition-all ${
                                                        active
                                                            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--ink)] font-bold shadow-[0_0_16px_var(--accent-glow)]'
                                                            : 'border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]'
                                                    }`}
                                                >
                                                    {tool}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
