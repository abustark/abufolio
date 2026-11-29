import { useMemo, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import {
    ArrowUpRight,
    CaretDown,
    GithubLogo,
    Lock,
    Notebook,
    Rows,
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
    { id: 'all', label: 'All' },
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
    const [sqft, setSqft] = useState(1200);
    const [bhk, setBhk] = useState(2);
    const [tier, setTier] = useState<TierKey>('metro');
    const [amen, setAmen] = useState<AmenKey>('standard');
    const [activePresetId, setActivePresetId] = useState<string>('custom');

    const { estimate, low, high } = useMemo(() => {
        const rate = ESTIMATOR_RATES[tier];
        const bhkFactor = 1 + Math.max(0, bhk - 2) * 0.045;
        const total = Math.round(sqft * rate * bhkFactor * ESTIMATOR_AMEN[amen]);
        return {
            estimate: total,
            low: Math.round(total * 0.958),
            high: Math.round(total * 1.042),
        };
    }, [sqft, bhk, tier, amen]);

    return (
        <details
            id="price-estimator"
            className="mt-4 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-soft)_84%,transparent)] overflow-hidden"
        >
            <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 select-none hover:bg-[var(--surface-hover)] transition-colors">
                <div>
                    <span className="block font-display text-sm font-bold text-[var(--text)]">
                        Instant estimator
                    </span>
                    <span className="block font-mono text-[0.7rem] text-[var(--muted)]">
                        Simplified ML baseline
                    </span>
                </div>
                <span className="font-mono text-sm font-bold text-[var(--accent)] tabular-nums">
                    {formatInrEstimate(estimate)}
                </span>
            </summary>

            <div className="border-t border-[var(--line)] p-4 space-y-3.5 text-xs">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick Bengaluru property presets">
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

                <label className="block">
                    <div className="flex justify-between font-mono text-[0.7rem] text-[var(--muted)] mb-1">
                        <span>Area</span>
                        <output className="text-[var(--text)] font-bold tabular-nums">
                            {sqft.toLocaleString('en-IN')} sq ft
                        </output>
                    </div>
                    <input
                        type="range"
                        min={500}
                        max={5000}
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

                <div>
                    <span className="block font-mono text-[0.7rem] text-[var(--muted)] mb-1.5">Bedrooms</span>
                    <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Bedrooms">
                        {[1, 2, 3, 4, 5].map((n) => (
                            <button
                                key={n}
                                type="button"
                                aria-pressed={bhk === n}
                                onClick={() => {
                                    setBhk(n);
                                    setActivePresetId('custom');
                                }}
                                className={`rounded-lg border py-1.5 font-mono text-xs font-bold cursor-pointer transition-colors ${
                                    bhk === n
                                        ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--accent)]'
                                        : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]'
                                }`}
                            >
                                {n === 5 ? '5+' : n}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                    <label className="block">
                        <span className="block font-mono text-[0.68rem] text-[var(--muted)] mb-1">Location tier</span>
                        <select
                            value={tier}
                            onChange={(e) => {
                                setTier(e.target.value as TierKey);
                                setActivePresetId('custom');
                            }}
                            className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text)]"
                        >
                            <option value="metro">Tier 1 Metro</option>
                            <option value="suburban">Suburban</option>
                            <option value="developing">Developing Hub</option>
                        </select>
                    </label>

                    <label className="block">
                        <span className="block font-mono text-[0.68rem] text-[var(--muted)] mb-1">Amenities</span>
                        <select
                            value={amen}
                            onChange={(e) => {
                                setAmen(e.target.value as AmenKey);
                                setActivePresetId('custom');
                            }}
                            className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text)]"
                        >
                            <option value="basic">Basic</option>
                            <option value="standard">Standard</option>
                            <option value="luxury">Luxury</option>
                        </select>
                    </label>
                </div>

                <p className="font-display text-lg font-bold text-[var(--text)] tabular-nums" aria-live="polite">
                    {formatInrEstimate(estimate)}{' '}
                    <span className="font-mono text-[0.72rem] font-normal text-[var(--muted)]">
                        ({formatInrEstimate(low)} – {formatInrEstimate(high)})
                    </span>
                </p>

                <p className="font-mono text-[0.68rem] text-[var(--muted)] leading-relaxed">
                    Simplified in-browser estimate (±4.2%). The full Random Forest model runs in the{' '}
                    <a
                        href="https://house-price-prediction-using-machine-learning-algorithms-9qccn.streamlit.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent)] underline"
                    >
                        Streamlit app
                    </a>
                    .
                </p>
            </div>
        </details>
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

function BrowserFrameCard({
    project,
    isSkillHighlighted,
    onOpenNotes,
    isList,
}: {
    project: ProjectItem;
    isSkillHighlighted: boolean;
    onOpenNotes: (p: ProjectItem) => void;
    isList: boolean;
}) {
    const { triggerHaptic } = usePortfolio();

    return (
        <SpotlightCard
            tilt
            className={`h-full overflow-hidden flex ${isList ? 'flex-col lg:flex-row' : 'flex-col'} ${
                isSkillHighlighted ? 'skill-match-glow' : ''
            }`}
        >
            {/* Safari / Browser Chrome Frame */}
            <div
                className={`border-[var(--line)] bg-[var(--bg-soft)] ${
                    isList
                        ? 'lg:w-[360px] shrink-0 border-b lg:border-b-0 lg:border-r'
                        : 'border-b'
                }`}
            >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface-elevated)] px-3 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                    </div>
                    <div className="inline-flex min-w-0 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-2.5 py-0.5 font-mono text-[0.66rem] text-[var(--muted)]">
                        <Lock size={10} weight="bold" aria-hidden="true" />
                        <span className="truncate">{project.domainBadge}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[0.64rem] font-bold text-[var(--accent)]">
                        {project.livePillLabel}
                    </span>
                </div>

                <a
                    href={project.primaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.shortTitle} live site`}
                    className="block aspect-[16/10] overflow-hidden"
                >
                    <picture>
                        <source srcSet={project.imageWebp} type="image/webp" />
                        <img
                            src={project.imagePng}
                            alt={project.imageAlt}
                            width={900}
                            height={560}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                        />
                    </picture>
                </a>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                            {project.categoryLabel}
                        </span>
                        <span className="font-mono text-[0.68rem] text-[var(--muted)]">{project.period}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)] mb-2.5">
                        {project.name}
                    </h3>

                    <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">{project.summary}</p>

                    <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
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
                                <span>Live site</span>
                                <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                            </a>
                        )}

                        {project.repoUrl && (
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] transition-colors"
                            >
                                <GithubLogo size={14} weight="duotone" aria-hidden="true" />
                                <span>GitHub repo</span>
                            </a>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            triggerHaptic(10);
                            onOpenNotes(project);
                        }}
                        aria-label={`Open case notes: ${project.shortTitle}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer transition-colors"
                    >
                        <Notebook size={14} weight="duotone" aria-hidden="true" />
                        <span>Case notes</span>
                    </button>
                </div>
            </div>
        </SpotlightCard>
    );
}

function MoreProjectRow({
    project,
    isSkillHighlighted,
    onOpenNotes,
}: {
    project: ProjectItem;
    isSkillHighlighted: boolean;
    onOpenNotes: (p: ProjectItem) => void;
}) {
    const { triggerHaptic } = usePortfolio();

    return (
        <SpotlightCard
            tilt
            className={`p-4 sm:p-5 flex flex-col md:flex-row gap-5 items-start ${
                isSkillHighlighted ? 'skill-match-glow' : ''
            }`}
        >
            <a
                href={project.primaryLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.shortTitle}`}
                className="w-full md:w-[270px] shrink-0 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] aspect-[16/10]"
            >
                <picture>
                    <source srcSet={project.imageWebp} type="image/webp" />
                    <img
                        src={project.imagePng}
                        alt={project.imageAlt}
                        width={900}
                        height={560}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    />
                </picture>
            </a>

            <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <p className="font-mono text-[0.72rem]">
                        <span className="font-bold uppercase tracking-wider text-[var(--accent)]">
                            {project.categoryLabel}
                        </span>
                        <span className="mx-2 text-[var(--muted)]">·</span>
                        <span className="text-[var(--muted)]">{project.period}</span>
                    </p>
                    <span className="rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[var(--accent)]">
                        {project.livePillLabel}
                    </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text)] mb-2">
                    {project.name}
                </h3>

                <p className="text-sm text-[var(--muted)] leading-relaxed mb-3.5">{project.summary}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="font-mono text-[0.68rem] px-2 py-0.5 rounded-md border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => triggerHaptic(10)}
                            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold"
                            style={{
                                background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                color: 'var(--ink)',
                            }}
                        >
                            <span>Live site</span>
                            <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </a>
                    )}
                    {project.repoUrl && (
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)]"
                        >
                            <GithubLogo size={14} weight="duotone" aria-hidden="true" />
                            <span>GitHub repo</span>
                        </a>
                    )}
                    <button
                        type="button"
                        onClick={() => {
                            triggerHaptic(10);
                            onOpenNotes(project);
                        }}
                        aria-label={`Open case notes: ${project.shortTitle}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                    >
                        <Notebook size={14} weight="duotone" aria-hidden="true" />
                        <span>Case notes</span>
                    </button>
                </div>

                {project.hasEstimator && <HousePriceEstimator />}
            </div>
        </SpotlightCard>
    );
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

    const filteredProjects = useMemo(() => {
        if (filter === 'all') return PROJECTS;
        return PROJECTS.filter((p) => p.categories.includes(filter));
    }, [filter]);

    const showSplitFeaturedAndMore = filter === 'all' && viewMode === 'grid';
    const featuredCards = showSplitFeaturedAndMore ? PROJECTS.slice(0, 3) : filteredProjects;
    const moreRows = showSplitFeaturedAndMore ? PROJECTS.slice(3) : [];

    const viewSwitcher = (
        <div
            role="radiogroup"
            aria-label="Project view mode"
            className="inline-flex items-center rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-soft)_85%,transparent)] p-0.5"
        >
            <button
                type="button"
                aria-checked={viewMode === 'grid'}
                role="radio"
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
                aria-checked={viewMode === 'list'}
                role="radio"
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
        <section id="work" aria-labelledby="work-title" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="02 / projects"
                    sectionLabel="Featured Projects"
                    title="Featured Projects"
                    description="Live production builds and machine learning applications covering predictive analytics, full-stack AI integrations, and serverless backend services."
                    stickyRight={viewSwitcher}
                    rightSlot={
                        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Project filters">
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
                                        className={`rounded-full px-3.5 py-2 text-xs sm:text-[0.8rem] font-semibold cursor-pointer transition-colors border ${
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
                        <span>
                            Highlighting deployments using skill: <strong>{highlightedSkill}</strong>
                        </span>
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
                            {featuredCards.map((project) => (
                                <motion.div
                                    key={project.id}
                                    layout={!reducedMotion}
                                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <BrowserFrameCard
                                        project={project}
                                        isSkillHighlighted={doesProjectMatchSkill(project, highlightedSkill)}
                                        onOpenNotes={setOpenProject}
                                        isList={viewMode === 'list'}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </LayoutGroup>

                {moreRows.length > 0 && (
                    <details className="mt-8 rounded-2xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_60%,transparent)] p-4 sm:p-5" open>
                        <summary className="flex cursor-pointer items-center justify-between gap-2 font-display text-base sm:text-lg font-bold text-[var(--text)] select-none">
                            <span className="inline-flex items-center gap-2.5">
                                <span>More projects</span>
                                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] px-2 font-mono text-xs text-[var(--accent)]">
                                    {moreRows.length}
                                </span>
                            </span>
                            <CaretDown size={16} weight="bold" className="text-[var(--muted)]" aria-hidden="true" />
                        </summary>

                        <div className="mt-5 flex flex-col gap-4">
                            {moreRows.map((project) => (
                                <MoreProjectRow
                                    key={project.id}
                                    project={project}
                                    isSkillHighlighted={doesProjectMatchSkill(project, highlightedSkill)}
                                    onOpenNotes={setOpenProject}
                                />
                            ))}
                        </div>
                    </details>
                )}

                {/* Isolated GSAP ScrollTrigger Pinned Architecture Reel */}
                <ArchitectureReel />
            </div>
        </section>
    );
}
