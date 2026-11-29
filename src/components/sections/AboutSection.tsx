import { motion } from 'motion/react';
import {
    Briefcase,
    ChartLineUp,
    Database,
    FilePdf,
    MapPin,
    ShieldCheck,
} from '@phosphor-icons/react';
import { OWNER } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

const ROLE_FIT = [
    { title: 'Data Analyst', detail: 'SQL diagnostics, KPI validation, Power BI' },
    { title: 'Analytics Engineer', detail: 'ETL checks, schema modeling, Python pipelines' },
    { title: 'ML Data Specialist', detail: 'Multimodal dataset audits at 98%+ accuracy' },
    { title: 'Applied AI Builder', detail: 'Serverless LLM gateways, RAG-ready tooling' },
] as const;

const STRENGTH_PILLARS = [
    {
        icon: ShieldCheck,
        metric: '98%+ Accuracy',
        title: 'Enterprise ML Data Audits at Amazon',
        body: 'Three years auditing multimodal text, image, audio, and video datasets while hitting up to 240% of monthly throughput targets and improving team efficiency by +16%.',
    },
    {
        icon: ChartLineUp,
        metric: '13,320 Records',
        title: 'End-to-End Predictive Modeling',
        body: 'Engineered leakage-safe frequency encoding and Random Forest regression (R² 0.787 log / CV 0.776), served via containerized FastAPI and multi-page Streamlit.',
    },
    {
        icon: Database,
        metric: '6 Live Apps',
        title: 'Production Full-Stack & Database Craft',
        body: 'From atomic 302 click tracking and $facet MongoDB pipelines in Linkly to SSE streaming across 31 models in ABot and Next.js 15 cron scrapers in PriceTracked.',
    },
] as const;

export function AboutSection() {
    const { reducedMotion, setResumeOpen, triggerHaptic } = usePortfolio();

    return (
        <section id="about" className="relative py-20 sm:py-24 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="01 · ABOUT"
                    sectionLabel="Role Fit & Enterprise Proof"
                    title="Grounded in enterprise data accuracy, built for modern analytics & AI."
                    description="Blending 3+ years of high-volume data validation at Amazon with deployed SQL backends, Python ML pipelines, and TypeScript web applications."
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Target Role Fit Bento Card */}
                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.18 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-7"
                    >
                        <SpotlightCard tilt className="h-full p-6 sm:p-7">
                            <div className="flex items-center justify-between gap-3 mb-5">
                                <div className="flex items-center gap-2.5">
                                    <Briefcase size={20} weight="duotone" className="text-[var(--accent)]" aria-hidden="true" />
                                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)]">
                                        Target Roles &amp; Immediate Value
                                    </h3>
                                </div>
                                <span className="font-mono text-[0.7rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]">
                                    Recruiter Fit
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {ROLE_FIT.map((role) => (
                                    <div
                                        key={role.title}
                                        className="rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-soft)_72%,transparent)] p-4 transition-colors hover:border-[var(--line-strong)]"
                                    >
                                        <p className="font-display text-sm sm:text-[0.95rem] font-bold text-[var(--text)]">
                                            {role.title}
                                        </p>
                                        <p className="mt-1 text-xs sm:text-[0.82rem] text-[var(--muted)] leading-snug">
                                            {role.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </SpotlightCard>
                    </motion.div>

                    {/* Availability, Location & Direct Resume Quick-Look Card */}
                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.18 }}
                        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5"
                    >
                        <SpotlightCard tilt className="h-full p-6 sm:p-7 flex flex-col justify-between gap-6">
                            <div>
                                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)] mb-3">
                                    <MapPin size={16} weight="duotone" aria-hidden="true" />
                                    <span>Base &amp; Target Locations</span>
                                </div>
                                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)] mb-2">
                                    {OWNER.targetLocations}
                                </h3>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">
                                    Currently {OWNER.currentRole} in Chennai with MCA &amp; BCA foundations in Madurai. Ready to contribute from day one across analytics engineering, data quality automation, and AI product delivery.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--line)]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        triggerHaptic(10);
                                        setResumeOpen(true);
                                    }}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition hover:-translate-y-0.5 active:scale-[0.98]"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                        color: 'var(--ink)',
                                    }}
                                >
                                    <FilePdf size={17} weight="bold" aria-hidden="true" />
                                    <span>Open resume (PDF)</span>
                                </button>
                                <span className="font-mono text-xs text-[var(--muted)]">
                                    {OWNER.availability}
                                </span>
                            </div>
                        </SpotlightCard>
                    </motion.div>

                    {/* 3 Core Engineering Strength Cards */}
                    {STRENGTH_PILLARS.map((pillar, idx) => {
                        const Icon = pillar.icon;
                        return (
                            <motion.div
                                key={pillar.title}
                                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.16 }}
                                transition={{
                                    duration: 0.45,
                                    delay: 0.06 * idx,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="lg:col-span-4"
                            >
                                <SpotlightCard tilt className="h-full p-6 flex flex-col justify-between gap-4">
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-4">
                                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]">
                                                <Icon size={20} weight="duotone" aria-hidden="true" />
                                            </span>
                                            <span className="font-mono text-xs font-bold text-[var(--accent)]">
                                                {pillar.metric}
                                            </span>
                                        </div>
                                        <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text)] mb-2">
                                            {pillar.title}
                                        </h3>
                                        <p className="text-sm text-[var(--muted)] leading-relaxed">
                                            {pillar.body}
                                        </p>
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
