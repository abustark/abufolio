import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type Lenis from 'lenis';
import { PALETTES, type PaletteConfig, type PaletteId, type ProjectItem, type ThemeMode } from '../data/portfolio';

interface ToastState {
    id: number;
    message: string;
    badge?: string;
}

interface PortfolioContextValue {
    theme: ThemeMode;
    toggleTheme: () => void;
    palette: PaletteId;
    paletteConfig: PaletteConfig;
    setPalette: (id: PaletteId, notify?: boolean) => void;
    cyclePalette: () => void;
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list', notify?: boolean) => void;
    toggleViewMode: () => void;
    activeSection: string;
    setActiveSection: (id: string) => void;
    highlightedSkill: string | null;
    setHighlightedSkill: (skill: string | null) => void;
    openProject: ProjectItem | null;
    setOpenProject: (project: ProjectItem | null) => void;
    resumeOpen: boolean;
    setResumeOpen: (open: boolean) => void;
    commandOpen: boolean;
    setCommandOpen: (open: boolean) => void;
    shortcutsOpen: boolean;
    setShortcutsOpen: (open: boolean) => void;
    toast: ToastState | null;
    showToast: (message: string, badge?: string) => void;
    reducedMotion: boolean;
    lenisRef: React.MutableRefObject<Lenis | null>;
    scrollToTarget: (selectorOrId: string) => void;
    triggerHaptic: (pattern?: number | number[]) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function getInitialTheme(): ThemeMode {
    try {
        const saved = localStorage.getItem('portfolio-theme');
        if (saved === 'light' || saved === 'dark') return saved;
        if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    } catch {
        /* ignore storage error */
    }
    return 'dark';
}

function getInitialPalette(): PaletteId {
    try {
        const saved = localStorage.getItem('portfolio-palette');
        if (saved === 'emerald' || saved === 'violet' || saved === 'blue' || saved === 'amber') return saved;
    } catch {
        /* ignore storage error */
    }
    return 'emerald';
}

function getInitialViewMode(): 'grid' | 'list' {
    try {
        const saved = localStorage.getItem('portfolio-view-mode');
        if (saved === 'list' || saved === 'grid') return saved;
    } catch {
        /* ignore storage error */
    }
    return 'grid';
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
    const [palette, setPaletteState] = useState<PaletteId>(getInitialPalette);
    const [viewMode, setViewModeState] = useState<'grid' | 'list'>(getInitialViewMode);
    const [activeSection, setActiveSection] = useState<string>('home');
    const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
    const [openProject, setOpenProject] = useState<ProjectItem | null>(null);
    const [resumeOpen, setResumeOpen] = useState(false);
    const [commandOpen, setCommandOpen] = useState(false);
    const [shortcutsOpen, setShortcutsOpen] = useState(false);
    const [toast, setToast] = useState<ToastState | null>(null);
    const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
        typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
    );

    const lenisRef = useRef<Lenis | null>(null);
    const toastTimerRef = useRef<number | null>(null);

    const showToast = useCallback((message: string, badge?: string) => {
        setToast({ id: Date.now(), message, badge });
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
    }, []);

    const triggerHaptic = useCallback((pattern: number | number[] = 10) => {
        try {
            if ('vibrate' in navigator && window.matchMedia('(pointer: coarse)').matches) {
                navigator.vibrate(pattern);
            }
        } catch {
            /* ignore unsupported vibration */
        }
    }, []);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = () => setReducedMotion(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        const body = document.body;
        const light = theme === 'light';
        root.classList.toggle('light-mode', light);
        root.classList.toggle('dark-mode', !light);
        body.classList.toggle('light-mode', light);
        body.classList.toggle('dark-mode', !light);
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f6f8fb' : '#080d13');
        try {
            localStorage.setItem('portfolio-theme', theme);
        } catch {
            /* ignore */
        }
    }, [theme]);

    useEffect(() => {
        document.documentElement.setAttribute('data-palette', palette);
        document.body.setAttribute('data-palette', palette);
        try {
            localStorage.setItem('portfolio-palette', palette);
        } catch {
            /* ignore */
        }
    }, [palette]);

    // Pause Lenis scrolling whenever any native dialog is open
    const anyModalOpen = Boolean(openProject || resumeOpen || commandOpen || shortcutsOpen);
    useEffect(() => {
        document.body.classList.toggle('modal-open', anyModalOpen);
        if (anyModalOpen) {
            lenisRef.current?.stop();
        } else {
            lenisRef.current?.start();
        }
    }, [anyModalOpen]);

    const toggleTheme = useCallback(() => {
        triggerHaptic(10);
        setTheme((prev) => {
            const next = prev === 'light' ? 'dark' : 'light';
            showToast(`Switched to ${next} mode`);
            return next;
        });
    }, [showToast, triggerHaptic]);

    const setPalette = useCallback(
        (id: PaletteId, notify = false) => {
            setPaletteState(id);
            if (notify) {
                const info = PALETTES.find((p) => p.id === id) ?? PALETTES[0];
                showToast(`Theme: ${info.name} · ${info.desc}`, info.isDefault ? 'DEFAULT' : undefined);
            }
        },
        [showToast],
    );

    const cyclePalette = useCallback(() => {
        triggerHaptic(10);
        const idx = PALETTES.findIndex((p) => p.id === palette);
        const next = PALETTES[(idx + 1) % PALETTES.length];
        setPalette(next.id, true);
    }, [palette, setPalette, triggerHaptic]);

    const setViewMode = useCallback(
        (mode: 'grid' | 'list', notify = false) => {
            setViewModeState(mode);
            try {
                localStorage.setItem('portfolio-view-mode', mode);
            } catch {
                /* ignore */
            }
            if (notify) {
                showToast(mode === 'list' ? 'Switched to List view' : 'Switched to Grid view');
            }
        },
        [showToast],
    );

    const toggleViewMode = useCallback(() => {
        triggerHaptic(10);
        setViewMode(viewMode === 'grid' ? 'list' : 'grid', true);
    }, [setViewMode, triggerHaptic, viewMode]);

    const scrollToTarget = useCallback(
        (selectorOrId: string) => {
            const id = selectorOrId.startsWith('#') ? selectorOrId : `#${selectorOrId}`;
            const target = document.querySelector(id) as HTMLElement | null;
            if (!target) return;

            if (lenisRef.current && !reducedMotion) {
                lenisRef.current.scrollTo(target, { offset: -72, duration: 1.05 });
            } else {
                target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
            }
        },
        [reducedMotion],
    );

    const paletteConfig = useMemo(
        () => PALETTES.find((p) => p.id === palette) ?? PALETTES[0],
        [palette],
    );

    const value = useMemo<PortfolioContextValue>(
        () => ({
            theme,
            toggleTheme,
            palette,
            paletteConfig,
            setPalette,
            cyclePalette,
            viewMode,
            setViewMode,
            toggleViewMode,
            activeSection,
            setActiveSection,
            highlightedSkill,
            setHighlightedSkill,
            openProject,
            setOpenProject,
            resumeOpen,
            setResumeOpen,
            commandOpen,
            setCommandOpen,
            shortcutsOpen,
            setShortcutsOpen,
            toast,
            showToast,
            reducedMotion,
            lenisRef,
            scrollToTarget,
            triggerHaptic,
        }),
        [
            activeSection,
            commandOpen,
            cyclePalette,
            highlightedSkill,
            openProject,
            palette,
            paletteConfig,
            reducedMotion,
            resumeOpen,
            scrollToTarget,
            setPalette,
            setViewMode,
            shortcutsOpen,
            showToast,
            theme,
            toast,
            toggleTheme,
            toggleViewMode,
            triggerHaptic,
            viewMode,
        ],
    );

    return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
    const ctx = useContext(PortfolioContext);
    if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
    return ctx;
}
