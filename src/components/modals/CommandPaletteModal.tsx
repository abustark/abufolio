import { useEffect, useMemo, useRef, useState } from 'react';
import {
    Compass,
    Copy,
    FilePdf,
    Keyboard,
    MagnifyingGlass,
    Moon,
    Palette,
    Rows,
    Sparkle,
    TerminalWindow,
    X,
} from '@phosphor-icons/react';
import { OWNER, PALETTES, PROJECTS, SKILL_CARDS } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';

interface CommandItem {
    id: string;
    group: 'Slash Commands' | 'Navigation' | 'Projects' | 'Palettes' | 'Actions';
    title: string;
    subtitle: string;
    keywords: string;
    swatch?: string;
    run: () => void;
}

export function CommandPaletteModal() {
    const {
        theme,
        paletteConfig,
        toggleTheme,
        setPalette,
        toggleViewMode,
        commandOpen,
        setCommandOpen,
        setOpenProject,
        setResumeOpen,
        setShortcutsOpen,
        scrollToTarget,
        showToast,
        triggerHaptic,
    } = usePortfolio();

    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const [query, setQuery] = useState('');
    const [activeIdx, setActiveIdx] = useState(0);
    const [intelAnswer, setIntelAnswer] = useState<string | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (commandOpen) {
            setQuery('');
            setActiveIdx(0);
            setIntelAnswer(null);
            if (!dialog.open) dialog.showModal();
            window.requestAnimationFrame(() => inputRef.current?.focus());
        } else if (dialog.open) {
            dialog.close();
        }
    }, [commandOpen]);

    const items = useMemo<CommandItem[]>(() => {
        const list: CommandItem[] = [
            {
                id: 'slash-amazon',
                group: 'Slash Commands',
                title: '/amazon',
                subtitle: 'Amazon ML Data Associate II impact metrics & daily validation role',
                keywords: '/amazon experience metrics accuracy 98 240 16%',
                run: () =>
                    setIntelAnswer(
                        'Amazon (Aug 2023 – Present, Chennai): 98%+ multimodal data accuracy across text, image, audio & video datasets, up to 240% monthly throughput goals, SQL & Python audit scripts, +16% team efficiency gain.',
                    ),
            },
            {
                id: 'slash-skills',
                group: 'Slash Commands',
                title: '/skills',
                subtitle: 'Core Analytics, Modeling, Database & Quality tools inventory',
                keywords: '/skills sql python pandas scikit-learn power bi mongodb postgresql',
                run: () =>
                    setIntelAnswer(
                        SKILL_CARDS.map((s) => `${s.index}: ${s.tools.slice(0, 4).join(', ')}`).join(' · '),
                    ),
            },
            {
                id: 'slash-model',
                group: 'Slash Commands',
                title: '/model',
                subtitle: 'Jump to Bengaluru House Price ML Regressor & interactive estimator',
                keywords: '/model house price ml random forest streamlit estimator',
                run: () => {
                    setCommandOpen(false);
                    scrollToTarget('#price-estimator');
                },
            },
            {
                id: 'slash-resume',
                group: 'Slash Commands',
                title: '/resume',
                subtitle: 'Open Basith AbuSyed Resume PDF Quick-Look modal',
                keywords: '/resume pdf cv download copy',
                run: () => {
                    setCommandOpen(false);
                    setResumeOpen(true);
                },
            },
            ...[
                { id: 'home', title: 'Hero & SQL Console', sub: 'Full-bleed 3D signal stage & live SQL/JSON runner' },
                { id: 'about', title: '01 · About & Role Fit', sub: 'Target Data/Analytics roles & strength pillars' },
                { id: 'work', title: '02 · Selected Work & Reel', sub: 'Six live deployments & architecture reel' },
                { id: 'skills', title: '03 · Capabilities Matrix', sub: 'Interactive tool highlighters' },
                { id: 'experience', title: '04 · Career & Education', sub: 'Amazon experience + MCA & BCA degrees' },
                { id: 'contact', title: '05 · Contact & Formspree', sub: 'Direct inquiry form & social channels' },
            ].map((sec) => ({
                id: `nav-${sec.id}`,
                group: 'Navigation' as const,
                title: sec.title,
                subtitle: sec.sub,
                keywords: `${sec.id} ${sec.title} ${sec.sub}`,
                run: () => {
                    setCommandOpen(false);
                    scrollToTarget(`#${sec.id}`);
                },
            })),
            ...PROJECTS.map((project) => ({
                id: `proj-${project.id}`,
                group: 'Projects' as const,
                title: `${project.shortTitle} — ${project.categoryLabel}`,
                subtitle: project.metrics.slice(0, 2).join(' · '),
                keywords: `${project.name} ${project.tags.join(' ')} ${project.summary}`,
                run: () => {
                    setCommandOpen(false);
                    setOpenProject(project);
                },
            })),
            ...PALETTES.map((p) => ({
                id: `pal-${p.id}`,
                group: 'Palettes' as const,
                title: `Palette: ${p.name}`,
                subtitle: p.desc,
                keywords: `theme color palette ${p.name} ${p.id}`,
                swatch: theme === 'dark' ? p.dark.accent : p.light.accent,
                run: () => {
                    setPalette(p.id);
                    setCommandOpen(false);
                },
            })),
            {
                id: 'act-theme',
                group: 'Actions',
                title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
                subtitle: `Current: ${theme} · Active palette: ${paletteConfig.name}`,
                keywords: 'dark light theme mode toggle',
                run: () => {
                    toggleTheme();
                    setCommandOpen(false);
                },
            },
            {
                id: 'act-view',
                group: 'Actions',
                title: 'Toggle Projects Grid / List Layout',
                subtitle: 'Switch card layout inside #work (shortcut: V)',
                keywords: 'view grid list layout projects',
                run: () => {
                    toggleViewMode();
                    setCommandOpen(false);
                    scrollToTarget('#work');
                },
            },
            {
                id: 'act-email',
                group: 'Actions',
                title: 'Copy Contact Email',
                subtitle: OWNER.email,
                keywords: 'email mail contact copy bas.abu',
                run: () => {
                    navigator.clipboard?.writeText(OWNER.email).catch(() => {});
                    showToast(`Copied ${OWNER.email}`);
                    setCommandOpen(false);
                },
            },
            {
                id: 'act-shortcuts',
                group: 'Actions',
                title: 'View Keyboard Shortcuts',
                subtitle: 'Press ? anytime',
                keywords: 'shortcuts keyboard keys help ?',
                run: () => {
                    setCommandOpen(false);
                    setShortcutsOpen(true);
                },
            },
        ];
        return list;
    }, [
        paletteConfig.name,
        scrollToTarget,
        setCommandOpen,
        setOpenProject,
        setPalette,
        setResumeOpen,
        setShortcutsOpen,
        showToast,
        theme,
        toggleTheme,
        toggleViewMode,
    ]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return items;
        return items.filter(
            (item) =>
                item.title.toLowerCase().includes(q) ||
                item.subtitle.toLowerCase().includes(q) ||
                item.keywords.toLowerCase().includes(q),
        );
    }, [items, query]);

    useEffect(() => {
        setActiveIdx(0);
    }, [query]);

    useEffect(() => {
        const activeEl = listRef.current?.children[activeIdx] as HTMLElement | undefined;
        activeEl?.scrollIntoView({ block: 'nearest' });
    }, [activeIdx]);

    const executeActive = (index: number) => {
        const item = filtered[index];
        if (!item) return;
        triggerHaptic(10);
        item.run();
    };

    const getGroupIcon = (group: CommandItem['group']) => {
        switch (group) {
            case 'Slash Commands':
                return TerminalWindow;
            case 'Navigation':
                return Compass;
            case 'Projects':
                return Sparkle;
            case 'Palettes':
                return Palette;
            default:
                return Rows;
        }
    };

    return (
        <dialog
            ref={dialogRef}
            onCancel={() => setCommandOpen(false)}
            onClose={() => setCommandOpen(false)}
            onClick={(e) => {
                if (e.target === dialogRef.current) setCommandOpen(false);
            }}
            aria-label="Spotlight command palette"
            className="native-dialog w-[min(94vw,640px)]"
        >
            <div className="flex max-h-[82dvh] flex-col">
                <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
                    <MagnifyingGlass size={19} weight="bold" className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
                            } else if (e.key === 'ArrowUp') {
                                e.preventDefault();
                                setActiveIdx((i) =>
                                    filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
                                );
                            } else if (e.key === 'Enter') {
                                e.preventDefault();
                                executeActive(activeIdx);
                            }
                        }}
                        placeholder="Search projects, palettes, sections, or type /amazon, /skills, /model..."
                        aria-label="Search portfolio commands"
                        className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
                    />
                    <button
                        type="button"
                        onClick={() => setCommandOpen(false)}
                        aria-label="Close command palette"
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
                    >
                        <X size={15} weight="bold" aria-hidden="true" />
                    </button>
                </div>

                {intelAnswer && (
                    <div className="border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] px-4 py-3 text-xs sm:text-sm text-[var(--text)] leading-relaxed">
                        <div className="mb-1 flex items-center justify-between font-mono text-[0.7rem] font-bold uppercase text-[var(--accent)]">
                            <span>Command Output</span>
                            <button
                                type="button"
                                onClick={() => setIntelAnswer(null)}
                                className="underline cursor-pointer"
                            >
                                Dismiss
                            </button>
                        </div>
                        <p>{intelAnswer}</p>
                    </div>
                )}

                <ul ref={listRef} role="listbox" className="flex-1 overflow-y-auto p-2 space-y-1">
                    {filtered.length === 0 ? (
                        <li className="px-4 py-8 text-center font-mono text-xs text-[var(--muted)]">
                            No matching commands found for "{query}".
                        </li>
                    ) : (
                        filtered.map((item, idx) => {
                            const Icon =
                                item.id === 'act-email'
                                    ? Copy
                                    : item.id === 'act-shortcuts'
                                      ? Keyboard
                                      : item.id === 'slash-resume'
                                        ? FilePdf
                                        : item.id === 'act-theme'
                                          ? Moon
                                          : getGroupIcon(item.group);
                            const selected = idx === activeIdx;

                            return (
                                <li key={item.id}>
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected={selected}
                                        onMouseEnter={() => setActiveIdx(idx)}
                                        onClick={() => executeActive(idx)}
                                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left cursor-pointer transition-colors ${
                                            selected
                                                ? 'bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--text)]'
                                                : 'text-[var(--muted)] hover:bg-[var(--bg-soft)]'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            {item.swatch ? (
                                                <span
                                                    className="h-4 w-4 shrink-0 rounded-full ring-2 ring-white/20"
                                                    style={{ background: item.swatch }}
                                                    aria-hidden="true"
                                                />
                                            ) : (
                                                <Icon
                                                    size={17}
                                                    weight="duotone"
                                                    className={selected ? 'text-[var(--accent)] shrink-0' : 'shrink-0'}
                                                    aria-hidden="true"
                                                />
                                            )}
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-[var(--text)]">
                                                    {item.title}
                                                </p>
                                                <p className="truncate text-xs text-[var(--muted)]">
                                                    {item.subtitle}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="shrink-0 font-mono text-[0.66rem] uppercase tracking-wider text-[var(--muted)]">
                                            {item.group}
                                        </span>
                                    </button>
                                </li>
                            );
                        })
                    )}
                </ul>

                <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-2 font-mono text-[0.68rem] text-[var(--muted)]">
                    <span>↑ ↓ Navigate · Enter Select</span>
                    <span>Esc Close</span>
                </div>
            </div>
        </dialog>
    );
}
