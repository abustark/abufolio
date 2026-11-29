import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
    Check,
    Code,
    Database,
    EnvelopeSimple,
    FileText,
    Play,
    SquaresFour,
} from '@phosphor-icons/react';
import {
    HERO_METRICS,
    HERO_ROLES,
    OWNER,
    PROFILE_JSON_LINES,
    SQL_PRESETS,
    TECH_STACK_MARQUEE,
} from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { HeroSignalStage } from '../three/HeroSignalStage';
import { SpotlightCard } from '../ui/SpotlightCard';

const STORAGE_ROLE_KEY = 'abufolio_hero_role_index';

export function HeroSection() {
    const {
        reducedMotion,
        scrollToTarget,
        setResumeOpen,
        showToast,
        triggerHaptic,
    } = usePortfolio();

    // Pointer tracking stored in a ref so the 3D scene reads it at 60/120Hz with 0 React re-renders
    const pointerRef = useRef({ x: 0, y: 0 });
    const heroSectionRef = useRef<HTMLElement>(null);

    const handlePointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
        if (e.pointerType !== 'mouse') return;
        const rect = heroSectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    }, []);

    // Role Typewriter with session persistence
    const [displayRole, setDisplayRole] = useState<string>(() => {
        try {
            const saved = sessionStorage.getItem(STORAGE_ROLE_KEY);
            const idx = saved !== null ? parseInt(saved, 10) : 0;
            if (!isNaN(idx) && HERO_ROLES[idx]) return HERO_ROLES[idx];
        } catch {
            /* ignore */
        }
        return HERO_ROLES[0];
    });

    useEffect(() => {
        if (reducedMotion) {
            setDisplayRole(HERO_ROLES[0]);
            return;
        }

        let roleIdx = 0;
        try {
            const saved = sessionStorage.getItem(STORAGE_ROLE_KEY);
            const parsed = saved !== null ? parseInt(saved, 10) : 0;
            if (!isNaN(parsed) && parsed >= 0 && parsed < HERO_ROLES.length) roleIdx = parsed;
        } catch {
            /* ignore */
        }

        let letterIdx = HERO_ROLES[roleIdx].length;
        let deleting = true;
        let timerId = 0;

        const tick = () => {
            if (deleting) {
                letterIdx -= 1;
                if (letterIdx <= 0) {
                    deleting = false;
                    roleIdx = (roleIdx + 1) % HERO_ROLES.length;
                    letterIdx = 1;
                    try {
                        sessionStorage.setItem(STORAGE_ROLE_KEY, String(roleIdx));
                    } catch {
                        /* ignore */
                    }
                    setDisplayRole(HERO_ROLES[roleIdx].slice(0, 1));
                    timerId = window.setTimeout(tick, 75);
                    return;
                }
                setDisplayRole(HERO_ROLES[roleIdx].slice(0, letterIdx));
                timerId = window.setTimeout(tick, 42);
            } else {
                const currentWord = HERO_ROLES[roleIdx];
                letterIdx += 1;
                setDisplayRole(currentWord.slice(0, letterIdx));
                if (letterIdx >= currentWord.length) {
                    deleting = true;
                    try {
                        sessionStorage.setItem(STORAGE_ROLE_KEY, String(roleIdx));
                    } catch {
                        /* ignore */
                    }
                    timerId = window.setTimeout(tick, 1700);
                    return;
                }
                timerId = window.setTimeout(tick, 80);
            }
        };

        timerId = window.setTimeout(tick, 1100);
        return () => window.clearTimeout(timerId);
    }, [reducedMotion]);

    // Live IST + visitor local clock
    const [clockLabel, setClockLabel] = useState('--:--:-- IST');
    useEffect(() => {
        const updateClock = () => {
            try {
                const now = new Date();
                const istTime = new Intl.DateTimeFormat('en-GB', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false,
                }).format(now);

                let userTz = '';
                try {
                    userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
                } catch {
                    /* ignore */
                }
                const isIndia = !userTz || userTz === 'Asia/Kolkata' || userTz === 'Asia/Calcutta';
                if (isIndia) {
                    setClockLabel(`${istTime} IST`);
                } else {
                    const localTime = new Intl.DateTimeFormat('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true,
                    }).format(now);
                    setClockLabel(`${istTime} IST · ${localTime}`);
                }
            } catch {
                setClockLabel('IST (UTC+5:30)');
            }
        };
        updateClock();
        const id = window.setInterval(updateClock, 1000);
        return () => window.clearInterval(id);
    }, []);

    // Copy email morph
    const [emailCopied, setEmailCopied] = useState(false);
    const handleCopyEmail = async () => {
        triggerHaptic(10);
        try {
            await navigator.clipboard.writeText(OWNER.email);
            setEmailCopied(true);
            showToast(`Copied ${OWNER.email} to clipboard`);
            window.setTimeout(() => setEmailCopied(false), 1600);
        } catch {
            showToast(`Email: ${OWNER.email}`);
        }
    };

    // Interactive SQL / JSON Console with WAI-ARIA ArrowLeft/ArrowRight navigation
    const [consoleTab, setConsoleTab] = useState<'sql' | 'profile'>('sql');
    const [sqlPresetKey, setSqlPresetKey] = useState<'role' | 'stack' | 'apps'>('role');
    const [isExecuting, setIsExecuting] = useState(false);
    const [execMs, setExecMs] = useState(14);
    const [statusNote, setStatusNote] = useState('Ready to execute');

    const activePreset = SQL_PRESETS[sqlPresetKey];

    const runQuery = (presetKey: 'role' | 'stack' | 'apps' = sqlPresetKey) => {
        triggerHaptic(10);
        setIsExecuting(true);
        setStatusNote('Executing query on replica...');
        window.setTimeout(() => {
            const ms = Math.floor(Math.random() * 7 + 11);
            const count = SQL_PRESETS[presetKey].rows.length;
            setExecMs(ms);
            setIsExecuting(false);
            setStatusNote(`✓ ${count} ${count === 1 ? 'row' : 'rows'} returned in ${ms}ms`);
        }, 260);
    };

    return (
        <section
            ref={heroSectionRef}
            id="home"
            onPointerMove={handlePointerMove}
            className="relative min-h-[100dvh] w-full flex flex-col justify-center overflow-hidden pt-20 pb-7 sm:pt-24 sm:pb-9"
        >
            {/* Full-Bleed Procedural 3D Hero Centerpiece (lazy mounted post-LCP) */}
            <HeroSignalStage pointerRef={pointerRef} />

            <div className="relative z-10 mx-auto w-full max-w-[1160px] px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(320px,0.82fr)] gap-10 lg:gap-12 items-center">
                    {/* Left Copy Column */}
                    <div className="min-w-0">
                        <p className="mb-4 font-mono text-xs sm:text-[0.82rem] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                            Data &amp; Analytics Engineer
                        </p>

                        <h1 className="max-w-[780px] font-display text-[clamp(2.25rem,5.2vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text)] mb-5">
                            <span className="sr-only">
                                Turning raw data into AI applications, analyst insights, SQL databases, predictive models, clean datasets, and AI workflows
                            </span>
                            <span aria-hidden="true">
                                Turning raw data into{' '}
                                <span className="block mt-1 min-h-[1.15em] text-[var(--accent)] drop-shadow-[0_0_24px_var(--accent-glow)]">
                                    {displayRole}
                                    <span className="caret-blink inline-block w-[0.07em] h-[0.86em] ml-1 align-middle bg-[var(--accent-cool)]" />
                                </span>
                            </span>
                        </h1>

                        <p className="max-w-[62ch] text-[var(--muted)] text-base sm:text-[1.1rem] leading-[1.7] mb-7">
                            Data &amp; Analytics Engineer with{' '}
                            <strong className="text-[var(--text)] font-semibold">
                                3+ years of enterprise experience at Amazon
                            </strong>{' '}
                            validating large-scale ML datasets with 98%+ accuracy, authoring SQL &amp; Python validation scripts, and engineering predictive models and deployed AI applications.
                        </p>

                        {/* Primary & Secondary CTAs */}
                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-8">
                            <button
                                type="button"
                                onClick={() => {
                                    triggerHaptic([12, 30, 12]);
                                    scrollToTarget('#work');
                                }}
                                className="inline-flex items-center justify-center gap-2.5 min-h-[3.4rem] px-7 rounded-full font-bold text-base cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                                style={{
                                    background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                    color: 'var(--ink)',
                                    boxShadow: '0 10px 30px var(--accent-glow)',
                                }}
                            >
                                <SquaresFour size={19} weight="bold" aria-hidden="true" />
                                <span>View projects</span>
                            </button>

                            <a
                                href={OWNER.resumePdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => {
                                    e.preventDefault();
                                    triggerHaptic(10);
                                    setResumeOpen(true);
                                }}
                                aria-label="Preview resume"
                                className="inline-flex items-center justify-center gap-2 min-h-[3.1rem] px-6 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_84%,transparent)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] font-semibold text-sm cursor-pointer transition hover:-translate-y-0.5 active:scale-[0.98]"
                            >
                                <FileText size={17} weight="duotone" aria-hidden="true" />
                                <span>Resume</span>
                            </a>

                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className={`inline-flex items-center justify-center gap-2 min-h-[3.1rem] px-6 rounded-full border bg-[color-mix(in_srgb,var(--surface)_84%,transparent)] font-semibold text-sm cursor-pointer transition hover:-translate-y-0.5 active:scale-[0.98] ${
                                    emailCopied
                                        ? 'border-[var(--success)] text-[var(--success)]'
                                        : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)]'
                                }`}
                            >
                                {emailCopied ? (
                                    <Check size={17} weight="bold" aria-hidden="true" />
                                ) : (
                                    <EnvelopeSimple size={17} weight="duotone" aria-hidden="true" />
                                )}
                                <span>{emailCopied ? 'Copied!' : 'Copy email'}</span>
                            </button>
                        </div>

                        {/* Metric Grid (Checked by scripts/check-site.mjs for Live deployments count!) */}
                        <dl
                            aria-label="Professional highlights"
                            className="grid grid-cols-3 gap-2.5 sm:gap-4 max-w-[680px]"
                        >
                            {HERO_METRICS.map((m, idx) => (
                                <motion.div
                                    key={m.label}
                                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                    className="surface-card p-3.5 sm:p-5 text-center sm:text-left"
                                >
                                    <dt className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--accent)] tabular-nums">
                                        {m.value}
                                    </dt>
                                    <dd className="mt-1 text-xs sm:text-sm font-semibold text-[var(--muted)]">
                                        {m.label}
                                    </dd>
                                </motion.div>
                            ))}
                        </dl>
                    </div>

                    {/* Right Column: Portrait Card + Interactive SQL Console */}
                    <aside aria-label="Profile summary" className="flex flex-col gap-3.5 min-w-0">
                        <SpotlightCard as="div" tilt className="overflow-hidden max-w-[380px] lg:max-w-none mx-auto w-full">
                            <div className="relative overflow-hidden rounded-[1.2rem] bg-[var(--surface-elevated)]">
                                <picture>
                                    <source
                                        srcSet="/pics/abu-400.webp 400w, /pics/abu.webp 800w"
                                        sizes="(max-width: 640px) 320px, 400px"
                                        type="image/webp"
                                    />
                                    <img
                                        src="/pics/abu.png"
                                        alt="Basith AbuSyed"
                                        width={800}
                                        height={840}
                                        fetchPriority="high"
                                        decoding="async"
                                        className="w-full aspect-[1/0.86] object-cover object-top block"
                                    />
                                </picture>

                                <div className="glass-chrome absolute bottom-3 inset-x-3 flex items-center justify-center flex-wrap gap-1.5 px-3 py-2 rounded-full border border-[var(--line-strong)] font-mono text-[0.7rem] font-semibold text-[var(--text)] shadow-[var(--shadow-sm)]">
                                    <span className="live-dot" aria-hidden="true" />
                                    <span>{OWNER.availability}</span>
                                    <span className="text-[var(--muted)]" aria-hidden="true">·</span>
                                    <span className="text-[var(--accent)] font-bold tracking-wide">{clockLabel}</span>
                                </div>
                            </div>
                        </SpotlightCard>

                        {/* Interactive SQL & Data Signal Console */}
                        <SpotlightCard
                            as="div"
                            aria-label="Interactive SQL & Data Console"
                            className="overflow-hidden max-w-[380px] lg:max-w-none mx-auto w-full"
                        >
                            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[var(--line)] bg-[var(--surface-elevated)]">
                                <div
                                    role="tablist"
                                    aria-label="Terminal views"
                                    className="flex items-center gap-1.5"
                                    onKeyDown={(e) => {
                                        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                                            e.preventDefault();
                                            setConsoleTab((prev) => (prev === 'sql' ? 'profile' : 'sql'));
                                        }
                                    }}
                                >
                                    <button
                                        type="button"
                                        role="tab"
                                        id="tab-btn-sql"
                                        aria-selected={consoleTab === 'sql'}
                                        aria-controls="pane-sql"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            setConsoleTab('sql');
                                        }}
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[0.72rem] font-semibold cursor-pointer transition ${
                                            consoleTab === 'sql'
                                                ? 'text-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] border border-[var(--line-strong)]'
                                                : 'text-[var(--muted)] hover:text-[var(--text)] border border-transparent'
                                        }`}
                                    >
                                        <Database size={13} weight="bold" aria-hidden="true" />
                                        <span>query.sql</span>
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        id="tab-btn-profile"
                                        aria-selected={consoleTab === 'profile'}
                                        aria-controls="pane-profile"
                                        onClick={() => {
                                            triggerHaptic(10);
                                            setConsoleTab('profile');
                                        }}
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[0.72rem] font-semibold cursor-pointer transition ${
                                            consoleTab === 'profile'
                                                ? 'text-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] border border-[var(--line-strong)]'
                                                : 'text-[var(--muted)] hover:text-[var(--text)] border border-transparent'
                                        }`}
                                    >
                                        <Code size={13} weight="bold" aria-hidden="true" />
                                        <span>profile.json</span>
                                    </button>
                                </div>
                                <span className="hidden min-[400px]:inline font-mono text-[0.68rem] font-semibold text-[var(--muted)]">
                                    {consoleTab === 'sql' ? 'SQL v2.4' : 'JSON'}
                                </span>
                            </div>

                            {consoleTab === 'sql' ? (
                                <div id="pane-sql" role="tabpanel" aria-labelledby="tab-btn-sql">
                                    <div
                                        role="group"
                                        aria-label="Preset SQL queries"
                                        className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--line)] overflow-x-auto"
                                    >
                                        {(Object.keys(SQL_PRESETS) as Array<'role' | 'stack' | 'apps'>).map((key) => {
                                            const active = sqlPresetKey === key;
                                            return (
                                                <button
                                                    key={key}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() => {
                                                        setSqlPresetKey(key);
                                                        runQuery(key);
                                                    }}
                                                    className={`shrink-0 px-2.5 py-1 rounded-md font-mono text-[0.66rem] font-semibold border cursor-pointer transition ${
                                                        active
                                                            ? 'text-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] border-[var(--line-strong)]'
                                                            : 'text-[var(--muted)] border-[var(--line)] hover:text-[var(--text)]'
                                                    }`}
                                                >
                                                    {SQL_PRESETS[key].label}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <div className="flex bg-[var(--bg-soft)] px-3.5 py-3 border-b border-[var(--line)] font-mono text-[0.73rem] leading-relaxed overflow-x-auto">
                                        <div className="flex flex-col pr-3 border-r border-[var(--line)] text-[var(--muted)] opacity-50 select-none text-right">
                                            {activePreset.lines.map((_, i) => (
                                                <span key={i}>{i + 1}</span>
                                            ))}
                                        </div>
                                        <pre className="m-0 pl-3 text-[var(--text)] whitespace-pre">
                                            <code>{activePreset.lines.join('\n')}</code>
                                        </pre>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--line)]">
                                        <button
                                            type="button"
                                            disabled={isExecuting}
                                            onClick={() => runQuery()}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-sans text-xs font-bold cursor-pointer disabled:opacity-60 transition active:scale-[0.97]"
                                            style={{
                                                background: 'linear-gradient(135deg, var(--accent-strong), var(--accent))',
                                                color: 'var(--ink)',
                                            }}
                                        >
                                            <Play size={12} weight="fill" aria-hidden="true" />
                                            <span>Run Query</span>
                                        </button>
                                        <span className="font-mono text-[0.68rem] text-[var(--muted)] truncate" aria-live="polite">
                                            {statusNote}
                                        </span>
                                    </div>

                                    <div className={`px-3.5 py-2.5 transition-opacity duration-200 ${isExecuting ? 'opacity-50' : 'opacity-100'}`}>
                                        <div className="flex items-center justify-between font-mono text-[0.65rem] text-[var(--muted)] mb-1.5">
                                            <span>
                                                RESULT SET ({activePreset.rows.length}{' '}
                                                {activePreset.rows.length === 1 ? 'row' : 'rows'} · {execMs}ms)
                                            </span>
                                            <span className="px-1.5 py-0.5 rounded bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-[var(--accent)] font-bold">
                                                {activePreset.db}
                                            </span>
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full border-collapse font-mono text-[0.7rem]">
                                                <thead>
                                                    <tr>
                                                        {activePreset.columns.map((col) => (
                                                            <th
                                                                key={col}
                                                                className="text-left py-1 px-1.5 text-[var(--muted)] font-bold border-b border-[var(--line)]"
                                                            >
                                                                {col}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {activePreset.rows.map((row, rIdx) => (
                                                        <tr key={rIdx}>
                                                            {row.map((cell, cIdx) => (
                                                                <td
                                                                    key={cIdx}
                                                                    className={`py-1.5 px-1.5 whitespace-nowrap font-bold ${
                                                                        cell.tone === 'accuracy'
                                                                            ? 'text-[var(--accent)]'
                                                                            : cell.tone === 'impact'
                                                                              ? 'text-[var(--accent-cool)]'
                                                                              : 'text-[var(--text)]'
                                                                    }`}
                                                                >
                                                                    {cell.text}
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div id="pane-profile" role="tabpanel" aria-labelledby="tab-btn-profile">
                                    <div className="flex bg-[var(--bg-soft)] px-3.5 py-3 border-b border-[var(--line)] font-mono text-[0.73rem] leading-relaxed overflow-x-auto">
                                        <div className="flex flex-col pr-3 border-r border-[var(--line)] text-[var(--muted)] opacity-50 select-none text-right">
                                            {PROFILE_JSON_LINES.map((_, i) => (
                                                <span key={i}>{i + 1}</span>
                                            ))}
                                        </div>
                                        <pre className="m-0 pl-3 text-[var(--text)] whitespace-pre">
                                            <code>{PROFILE_JSON_LINES.join('\n')}</code>
                                        </pre>
                                    </div>
                                    <div className="flex items-center justify-between px-3.5 py-2.5">
                                        <span className="px-2 py-0.5 rounded bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-[var(--accent)] font-mono text-[0.65rem] font-bold">
                                            JSON VALIDATED
                                        </span>
                                        <span className="font-mono text-[0.68rem] text-[var(--muted)]">schema v1.0 · UTF-8</span>
                                    </div>
                                </div>
                            )}
                        </SpotlightCard>
                    </aside>
                </div>

                {/* Single Marquee Strip on the Page (Honors prefers-reduced-motion) */}
                <div
                    aria-label="Core technologies"
                    className="marquee-wrap mt-10 overflow-hidden select-none"
                    style={{
                        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
                        maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
                    }}
                >
                    <div className="marquee-track gap-3">
                        {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((tech, idx) => (
                            <span
                                key={`${tech}-${idx}`}
                                aria-hidden={idx >= TECH_STACK_MARQUEE.length}
                                className="rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_75%,transparent)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--muted)] whitespace-nowrap"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
