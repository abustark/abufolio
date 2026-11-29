import { useMemo, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import {
    ArrowUpRight,
    CaretDown,
    CaretUp,
    Code,
    GithubLogo,
    Lock,
    Notebook,
    Rows,
    SlidersHorizontal,
    SquaresFour,
} from '@phosphor-icons/react';
import {
    ESTIMATOR_AMEN,
    ESTIMATOR_PRESETS,
    ESTIMATOR_RATES,
    PROJECTS,
    type ProjectFilter,
    type ProjectItem,
} from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';
import { ArchitectureReel } from './ArchitectureReel';

const FILTER_TABS: Array<{ id: ProjectFilter; label: string }> = [
    { id: 'all', label: 'All (6)' },
    { id: 'ai', label: 'AI Applications' },
    { id: 'db', label: 'Cloud & Databases' },
    { id: 'data', label: 'Data & ML' },
];

type TierKey = keyof typeof ESTIMATOR_RATES;
type AmenKey = keyof typeof ESTIMATOR_AMEN;

function formatInrEstimate(amountInr: number): string {
    if (amountInr >= 10_000_000) {
        return `₹${(amountInr / 10_000_000).toFixed(2)} Cr`;
    }
    return `₹${(amountInr / 100_000).toFixed(1)} L`;
}

function HousePriceEstimator() {
    const [sqft, setSqft] = useState(1450);
    const [bhk, setBhk] = useState(3);
    const [tier, setTier] = useState<TierKey>('metro');
    const [amen, setAmen] = useState<AmenKey>('standard');
    const [activePresetId, setActivePresetId] = useState<string>('custom');

    const { estimate, perSqft } = useMemo(() => {
        const rate = ESTIMATOR_RATES[tier];
        const bhkFactor = 1 + Math.max(0, bhk - 2) * 0.045;
        const total = Math.round(sqft * rate * bhkFactor * ESTIMATOR_AMEN[amen]);
        return {
            estimate: total,
            perSqft: Math.round(total / Math.max(1, sqft)),
        };
    }, [sqft, bhk, tier, amen]);

    return (
        <div
            id="price-estimator"
            className="mt-4 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-soft)_80%,transparent)] p-4"
        >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                    <SlidersHorizontal size={14} weight="duotone" aria-hidden="true" />
                    <span>Interactive Bengaluru ML Estimator</span>
                </span>
                <div className="text-right">
                    <span className="font-display text-lg font-bold text-[var(--text)] tabular-nums">
                        {formatInrEstimate(estimate)}
                    </span>
                    <span className="ml-2 font-mono text-[0.7rem] text-[var(--muted)] tabular-nums">
                        ({perSqft.toLocaleString('en-IN')}/sqft)
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
                {ESTIMATOR_PRESETS.map((preset) => (
                    <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                            setSqft(preset.sqft);
                            setBhk(preset.bhk);
                            setTier(preset.tier);
                            setAmen(preset.amen);
                            setActivePresetId(preset.id);
                        }}
                        className={`px-2.5 py-1 rounded-full font-mono text-[0.68rem] font-semibold border cursor-pointer transition-colors ${
                            activePresetId === preset.id
                                ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--accent)]'
                                : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]'
                        }`}
                    >
                        {preset.label}
                    </button>
                ))}
            </div>

            <div className="space-y-3 text-xs">
                <label className="block">
                    <div className="flex justify-between font-mono text-[0.7rem] text-[var(--muted)] mb-1">
                        <span>Area (Sq.Ft)</span>
                        <span className="text-[var(--text)] font-bold tabular-nums">{sqft.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                        type="range"
                        min={550}
                        max={4500}
                        step={50}
                        value={sqft}
                        aria-label="Property area in square feet"
                        onChange={(e) => {
                            setSqft(Number(e.target.value));
                            setActivePresetId('custom');
                        }}
                        className="w-full accent-[var(--accent)] cursor-pointer"
                    />
                </label>

                <div className="grid grid-cols-3 gap-2">
                    <label className="block">
                        <span className="block font-mono text-[0.68rem] text-[var(--muted)] mb-1">BHK</span>
                        <select
                            value={bhk}
                            aria-label="Number of bedrooms"
                            onChange={(e) => {
                                setBhk(Number(e.target.value));
                                setActivePresetId('custom');
                            }}
                            className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-xs text-[var(--text)]"
                        >
                            {[1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>{n} BHK</option>
                            ))}
                        </select>
                    </label>

                    <label className="block">
                        <span className="block font-mono text-[0.68rem] text-[var(--muted)] mb-1">Zone</span>
                        <select
                            value={tier}
                            aria-label="Bengaluru location tier"
                            onChange={(e) => {
                                setTier(e.target.value as TierKey);
                                setActivePresetId('custom');
                            }}
                            className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-xs text-[var(--text)]"
                        >
                            <option value="metro">Metro</option>
                            <option value="suburban">IT Belt</option>
                            <option value="developing">Outer</option>
                        </select>
                    </label>

                    <label className="block">
                        <span className="block font-mono text-[0.68rem] text-[var(--muted)] mb-1">Tier</span>
                        <select
                            value={amen}
                            aria-label="Amenities tier"
                            onChange={(e) => {
                                setAmen(e.target.value as AmenKey);
                                setActivePresetId('custom');
                            }}
                            className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-xs text-[var(--text)]"
                        >
                            <option value="basic">Basic</option>
                            <option value="standard">Std</option>
                            <option value="luxury">Luxury</option>
                        </select>
                    </label>
                </div>
            </div>

            <p className="mt-2.5 font-mono text-[0.66rem] text-[var(--muted)]">
                Interactive heuristic tuned to 13,320-record ranges; full Random Forest (R² 0.787) runs live via Streamlit.
            </p>
        </div>
    );
}

function doesProjectMatchSkill(project: ProjectItem, skill: string | null): boolean {
    if (!skill) return false;
    const normalized = skill.toLowerCase();
    const keywords = normalized
        .replace(/[()&/+]/g, ' ')
        .split(/\s+/)
        .filter((word) => word.length >= 2 && !['and', 'the', 'for', 'with'].includes(word));

    const haystack = [
        project.name,
        project.categoryLabel,
        project.summary,
        project.description,
        project.focus,
        ...project.tags,
        ...project.metrics,
    ]
        .join(' ')
        .toLowerCase();

    if (haystack.includes(normalized)) return true;
    return keywords.some((kw) => haystack.includes(kw));
}

export function ProjectsSection() {
    const {
        viewMode,
        setViewMode,
        highlightedSkill,
        setOpenProject,
        reducedMotion,
        triggerHaptic,
    } = usePortfolio();

    const [filter, setFilter] = useState<ProjectFilter>('all');
    const [showAllMobile, setShowAllMobile] = useState(false);

    const filteredProjects = useMemo(() => {
        if (filter === 'all') return PROJECTS;
        return PROJECTS.filter((p) => p.categories.includes(filter));
    }, [filter]);

    const viewSwitcher = (
        <div
            role="group"
            aria-label="Project layout view mode"
            className="inline-flex items-center rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-soft)_85%,transparent)] p-0.5"
        >
            <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => {
                    triggerHaptic(10);
                    setViewMode('grid');
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                    viewMode === 'grid'
                        ? 'bg-[var(--accent)] text-[var(--ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
            >
                <SquaresFour size={14} weight="bold" aria-hidden="true" />
                <span>Grid</span>
            </button>
            <button
                type="button"
                aria-pressed={viewMode === 'list'}
                onClick={() => {
                    triggerHaptic(10);
                    setViewMode('list');
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                    viewMode === 'list'
                        ? 'bg-[var(--accent)] text-[var(--ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
            >
                <Rows size={14} weight="bold" aria-hidden="true" />
                <span>List</span>
            </button>
        </div>
    );

    return (
        <section id="work" className="relative py-20 sm:py-24 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="02 · SELECTED WORK"
                    sectionLabel="Production Systems & ML"
                    title="Live deployments engineered end-to-end."
                    description="Six verified systems ranked by architectural complexity — from multi-provider AI streaming and MongoDB $facet analytics to leakage-safe machine learning pipelines."
                    stickyRight={viewSwitcher}
                    rightSlot={
                        <div className="flex flex-wrap items-center gap-2">
                            {FILTER_TABS.map((tab) => {
                                const active = filter === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => {
                                            triggerHaptic(10);
                                            setFilter(tab.id);
                                        }}
                                        className={`relative rounded-full px-3.5 py-2 text-xs sm:text-[0.8rem] font-semibold cursor-pointer transition-colors border ${
                                            active
                                                ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--accent)]'
                                                : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)]'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    }
                />

                {highlightedSkill && (
                    <div className="mb-6 flex items-center justify-between rounded-xl border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] px-4 py-2 text-xs font-mono text-[var(--accent)]">
                        <span>Highlighting deployments using skill: <strong>{highlightedSkill}</strong></span>
                    </div>
                )}

                <LayoutGroup>
                    <motion.div
                        layout={!reducedMotion}
                        className={
                            viewMode === 'list'
                                ? 'flex flex-col gap-5'
                                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                        }
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredProjects.map((project, index) => {
                                const hiddenOnCompactMobile =
                                    filter === 'all' &&
                                    viewMode === 'grid' &&
                                    !showAllMobile &&
                                    index >= 3;
                                const isSkillHighlighted = doesProjectMatchSkill(project, highlightedSkill);

                                return (
                                    <motion.div
                                        key={project.id}
                                        layout={!reducedMotion}
                                        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                                        className={hiddenOnCompactMobile ? 'hidden md:block' : 'block'}
                                    >
                                        <SpotlightCard
                                            tilt={viewMode === 'grid'}
                                            className={`h-full overflow-hidden flex ${
                                                viewMode === 'list'
                                                    ? 'flex-col lg:flex-row'
                                                    : 'flex-col'
                                            } ${isSkillHighlighted ? 'skill-match-glow' : ''}`}
                                        >
                                            {/* Preview Artwork */}
                                            <div
                                                className={`relative overflow-hidden bg-[var(--bg-soft)] border-[var(--line)] ${
                                                    viewMode === 'list'
                                                        ? 'lg:w-[340px] shrink-0 border-b lg:border-b-0 lg:border-r aspect-[16/10] lg:aspect-auto'
                                                        : 'aspect-[16/10] border-b'
                                                }`}
                                            >
                                                <picture>
                                                    <source srcSet={project.imageWebp} type="image/webp" />
                                                    <img
                                                        src={project.imagePng}
                                                        alt={project.imageAlt}
                                                        loading={index < 3 ? 'eager' : 'lazy'}
                                                        decoding="async"
                                                        className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                                                    />
                                                </picture>
                                                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[0.68rem] font-semibold text-white">
                                                    <span className="live-dot" aria-hidden="true" />
                                                    <span>{project.livePillLabel}</span>
                                                </span>
                                            </div>

                                            {/* Card Body */}
                                            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                                                <div>
                                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                                        <span className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                                                            {project.categoryLabel}
                                                        </span>
                                                        <span className="font-mono text-[0.68rem] text-[var(--muted)]">
                                                            {project.period}
                                                        </span>
                                                    </div>

                                                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)] mb-2.5">
                                                        {project.name}
                                                    </h3>

                                                    <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                                                        {project.summary}
                                                    </p>

                                                    {/* Verified Metrics */}
                                                    <div className="flex flex-wrap gap-1.5 mb-3">
                                                        {project.metrics.map((metric) => (
                                                            <span
                                                                key={metric}
                                                                className="font-mono text-[0.68rem] font-semibold px-2 py-0.5 rounded-md border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]"
                                                            >
                                                                {metric}
                                                            </span>
                                                        ))}
                                                    </div>

                                                    {/* Stack Tags */}
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {project.tags.slice(0, 4).map((tag) => (
                                                            <span
                                                                key={tag}
                                                                className="font-mono text-[0.68rem] px-2 py-0.5 rounded-md border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)]"
                                                            >
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>

                                                    {project.hasEstimator && <HousePriceEstimator />}
                                                </div>

                                                {/* Action Row */}
                                                <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        {project.liveUrl && (
                                                            <a
                                                                href={project.liveUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                onClick={() => triggerHaptic(10)}
                                                                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition hover:-translate-y-0.5"
                                                                style={{
                                                                    background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                                                    color: 'var(--ink)',
                                                                }}
                                                            >
                                                                <span>Live Demo</span>
                                                                <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                                                            </a>
                                                        )}

                                                        {project.repoUrl ? (
                                                            <a
                                                                href={project.repoUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] transition-colors"
                                                            >
                                                                <GithubLogo size={14} weight="duotone" aria-hidden="true" />
                                                                <span>Source</span>
                                                            </a>
                                                        ) : project.isPrivateRepo ? (
                                                            <span
                                                                title="Source repository is private"
                                                                className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1.5 font-mono text-[0.68rem] text-[var(--muted)]"
                                                            >
                                                                <Lock size={12} weight="duotone" aria-hidden="true" />
                                                                <span>Private</span>
                                                            </span>
                                                        ) : null}
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            triggerHaptic(10);
                                                            setOpenProject(project);
                                                        }}
                                                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer transition-colors"
                                                    >
                                                        <Notebook size={14} weight="duotone" aria-hidden="true" />
                                                        <span>Case Notes</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </SpotlightCard>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>
                </LayoutGroup>

                {/* Mobile-only expandable toggle when showing All Grid cards */}
                {filter === 'all' && viewMode === 'grid' && PROJECTS.length > 3 && (
                    <div className="mt-6 flex justify-center md:hidden">
                        <button
                            type="button"
                            onClick={() => {
                                triggerHaptic(10);
                                setShowAllMobile((prev) => !prev);
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-2.5 font-mono text-xs font-bold text-[var(--accent)] cursor-pointer"
                        >
                            {showAllMobile ? (
                                <>
                                    <CaretUp size={15} weight="bold" aria-hidden="true" />
                                    <span>Show fewer projects</span>
                                </>
                            ) : (
                                <>
                                    <CaretDown size={15} weight="bold" aria-hidden="true" />
                                    <span>Show all {PROJECTS.length} projects (+3 incl. ML Estimator)</span>
                                    <Code size={14} weight="duotone" aria-hidden="true" />
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* Isolated GSAP ScrollTrigger Pinned Showcase Leaf */}
                <ArchitectureReel />
            </div>
        </section>
    );
}
