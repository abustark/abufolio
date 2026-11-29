import { ArrowUpRight } from '@phosphor-icons/react';
import { OWNER } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

const TARGET_ROLES = [
    'Data & Analytics Engineer',
    'Data Analyst',
    'Database / SQL Developer',
    'Applied AI Developer',
] as const;

const STRENGTHS = [
    {
        num: '01',
        title: 'Enterprise ML Data Quality & Pipeline Rigor:',
        body: 'Validated large-scale multimodal datasets (text, image, audio, video) at Amazon with 98%+ accuracy, exceeding productivity targets up to 240%. Authored SQL queries and Python operational scripts to detect anomalies and guarantee high-integrity inputs for model training.',
    },
    {
        num: '02',
        title: 'Predictive Modeling & Analytics:',
        body: 'Conducted exploratory data analysis, correlation diagnostics, and careful feature engineering. Trained Random Forest regression models benchmarked against baseline algorithms and deployed interactive Streamlit inference applications.',
    },
    {
        num: '03',
        title: 'Database Systems & Backend Engineering:',
        body: 'Engineered normalized relational schemas (PostgreSQL, MySQL) and optimized NoSQL data layers (MongoDB Atlas, Firebase Firestore) with cached serverless connection utilities and secure REST APIs.',
    },
] as const;

export function AboutSection() {
    const { setResumeOpen, triggerHaptic } = usePortfolio();

    return (
        <section id="about" aria-labelledby="about-title" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="01 / role fit"
                    sectionLabel="Role Fit & Focus"
                    title="Role Fit & Focus"
                    descriptionNode={
                        <p className="mt-2.5 max-w-[70ch] text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                            Targeting <strong className="text-[var(--text)] font-semibold">Data &amp; Analytics Engineering</strong>,{' '}
                            <strong className="text-[var(--text)] font-semibold">Data Analysis</strong>, and{' '}
                            <strong className="text-[var(--text)] font-semibold">Database / SQL Development</strong> roles. Combining rigorous enterprise data validation and SQL/Python scripting at Amazon with predictive modeling and full-stack AI application development.
                        </p>
                    }
                />

                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.9fr)] gap-6 items-stretch">
                    {/* Left Card: Target Roles + Numbered Strengths */}
                    <SpotlightCard className="p-6 sm:p-7 flex flex-col gap-5">
                        <div>
                            <p className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--accent)] mb-3">
                                Target roles
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {TARGET_ROLES.map((role) => (
                                    <span
                                        key={role}
                                        className="rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] px-3 py-1 font-mono text-xs font-semibold text-[var(--text)]"
                                    >
                                        {role}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <ul className="space-y-4 border-t border-[var(--line)] pt-5">
                            {STRENGTHS.map((item) => (
                                <li key={item.num} className="flex items-start gap-3.5 text-sm leading-relaxed">
                                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-mono text-xs font-bold text-[var(--accent)]">
                                        {item.num}
                                    </span>
                                    <p className="text-[var(--muted)]">
                                        <strong className="text-[var(--text)] font-semibold">{item.title}</strong>{' '}
                                        {item.body}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </SpotlightCard>

                    {/* Right Card: Summary & Target Locations */}
                    <SpotlightCard className="p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div>
                            <p className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                                Summary &amp; Target Locations
                            </p>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)] mb-2.5">
                                {OWNER.name}
                            </h3>
                            <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">
                                Based in Madurai, Tamil Nadu, India · Prioritizing{' '}
                                <strong className="text-[var(--text)] font-semibold">Remote</strong> &amp;{' '}
                                <strong className="text-[var(--text)] font-semibold">Hybrid</strong> opportunities (Madurai, Coimbatore, Chennai).
                            </p>

                            <ul className="space-y-2.5 border-t border-[var(--line)] pt-4 text-sm">
                                <li className="flex items-baseline justify-between gap-3">
                                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Current</span>
                                    <span className="text-right font-medium text-[var(--text)]">{OWNER.currentRole}</span>
                                </li>
                                <li className="flex items-baseline justify-between gap-3">
                                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Open to</span>
                                    <span className="text-right font-medium text-[var(--text)]">Remote &amp; Hybrid Data Roles</span>
                                </li>
                                <li className="flex items-baseline justify-between gap-3">
                                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Inbox</span>
                                    <a
                                        href={`mailto:${OWNER.email}`}
                                        className="font-mono text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline"
                                    >
                                        {OWNER.email}
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <a
                            href={OWNER.resumePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                                e.preventDefault();
                                triggerHaptic(10);
                                setResumeOpen(true);
                            }}
                            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold cursor-pointer transition hover:-translate-y-0.5 active:scale-[0.98]"
                            style={{
                                background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                color: 'var(--ink)',
                                boxShadow: '0 8px 24px var(--accent-glow)',
                            }}
                        >
                            <span>Open resume (PDF)</span>
                            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                        </a>
                    </SpotlightCard>
                </div>
            </div>
        </section>
    );
}
