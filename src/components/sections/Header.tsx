import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { List, MagnifyingGlass, Moon, Palette, Sun, X, Check } from '@phosphor-icons/react';
import { OWNER, PALETTES } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';

const NAV_ITEMS = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
] as const;

export function Header() {
    const {
        theme,
        toggleTheme,
        palette,
        paletteConfig,
        setPalette,
        activeSection,
        setCommandOpen,
        scrollToTarget,
        triggerHaptic,
    } = usePortfolio();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
    const paletteWrapRef = useRef<HTMLDivElement>(null);

    const isMac = typeof navigator !== 'undefined' && navigator.platform.toUpperCase().includes('MAC');

    useEffect(() => {
        document.body.classList.toggle('menu-open', mobileOpen);
        return () => document.body.classList.remove('menu-open');
    }, [mobileOpen]);

    useEffect(() => {
        const onDocClick = (e: MouseEvent) => {
            if (paletteWrapRef.current && !paletteWrapRef.current.contains(e.target as Node)) {
                setPaletteMenuOpen(false);
            }
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setPaletteMenuOpen(false);
                setMobileOpen(false);
            }
        };
        document.addEventListener('mousedown', onDocClick);
        window.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDocClick);
            window.removeEventListener('keydown', onKey);
        };
    }, []);

    const handleNavClick = (id: string) => {
        triggerHaptic(10);
        setMobileOpen(false);
        scrollToTarget(`#${id}`);
    };

    return (
        <>
            {/* Fixed top scroll progress indicator driven by Lenis/ScrollTrigger */}
            <div
                id="scroll-progress-bar"
                aria-hidden="true"
                className="fixed top-0 left-0 z-[300] h-[3px] w-full origin-left scale-x-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(90deg, var(--accent-strong), var(--accent), var(--accent-cool))',
                    boxShadow: '0 0 12px var(--accent-glow)',
                }}
            />

            {/* Mobile scrim */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-sm lg:hidden"
                        aria-hidden="true"
                    />
                )}
            </AnimatePresence>

            <header
                id="site-header"
                className="fixed inset-x-0 top-0 z-[100] px-3 sm:px-4 pt-[max(0.7rem,env(safe-area-inset-top))] pointer-events-none transition-all duration-200"
            >
                <nav
                    aria-label="Primary navigation"
                    className="glass-chrome pointer-events-auto mx-auto flex w-full max-w-[1160px] items-center justify-between gap-2 sm:gap-3 rounded-full border border-[var(--line)] px-2.5 sm:px-4 py-2 shadow-[var(--shadow-sm)] transition-colors duration-200"
                >
                    <a
                        href="#home"
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavClick('home');
                        }}
                        aria-label="Basith AbuSyed home"
                        className="flex items-center gap-2 sm:gap-3 min-w-0 group"
                    >
                        <span
                            className="inline-grid place-items-center min-w-[2.35rem] sm:min-w-[2.75rem] h-9 sm:h-10 px-2 rounded-xl font-display font-bold text-xs sm:text-sm tracking-wide select-none transition-transform duration-200 group-hover:scale-[1.03]"
                            style={{
                                background: 'linear-gradient(135deg, var(--accent-cool), var(--accent) 55%, var(--accent-strong))',
                                color: 'var(--ink)',
                                boxShadow: '0 4px 14px var(--accent-glow)',
                            }}
                        >
                            {OWNER.monogram}
                        </span>
                        <span className="hidden min-[360px]:block leading-tight min-w-0">
                            <strong className="block font-display text-[0.8rem] sm:text-[0.96rem] font-bold text-[var(--text)] whitespace-nowrap">
                                {OWNER.name}
                            </strong>
                            <small className="hidden sm:block text-[0.74rem] text-[var(--muted)] font-mono">
                                Data &amp; AI Portfolio
                            </small>
                        </span>
                    </a>

                    {/* Desktop Navigation Links with Motion sliding pill */}
                    <div className="hidden lg:flex items-center gap-1" role="navigation">
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleNavClick(item.id);
                                    }}
                                    className={`relative px-3.5 py-2 rounded-full text-sm font-semibold transition-colors duration-150 ${
                                        isActive
                                            ? 'text-[var(--accent)]'
                                            : 'text-[var(--muted)] hover:text-[var(--text)]'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                                            className="absolute inset-0 rounded-full border border-[var(--line-strong)]"
                                            style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)' }}
                                        />
                                    )}
                                    <span className="relative z-10">{item.label}</span>
                                </a>
                            );
                        })}
                    </div>

                    {/* Action Controls */}
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => {
                                triggerHaptic(10);
                                setCommandOpen(true);
                            }}
                            aria-label="Open command palette (Ctrl+K or Cmd+K)"
                            className="hidden md:inline-flex items-center gap-2 min-h-[2.65rem] px-3 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_75%,transparent)] text-[var(--text)] text-xs font-bold cursor-pointer hover:border-[var(--line-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.97] transition"
                        >
                            <MagnifyingGlass size={15} weight="bold" aria-hidden="true" />
                            <kbd className="font-mono text-[0.7rem] px-1.5 py-0.5 rounded border border-[var(--line-strong)] text-[var(--accent)]">
                                {isMac ? '⌘K' : 'Ctrl K'}
                            </kbd>
                        </button>

                        {/* 4-Palette Signature Switcher (Popover + Swatch Dots) */}
                        <div className="relative" ref={paletteWrapRef}>
                            <button
                                type="button"
                                onClick={() => {
                                    triggerHaptic(10);
                                    setPaletteMenuOpen((v) => !v);
                                }}
                                aria-expanded={paletteMenuOpen}
                                aria-haspopup="menu"
                                aria-label={`Color palette: ${paletteConfig.name}. Open palette selector`}
                                title={`Palette: ${paletteConfig.name}`}
                                className="inline-flex items-center justify-center gap-2 min-h-[44px] h-[44px] px-3 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_75%,transparent)] text-[var(--text)] cursor-pointer hover:border-[var(--line-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.97] transition"
                            >
                                <Palette size={17} weight="duotone" className="text-[var(--accent)]" aria-hidden="true" />
                                <span className="flex items-center gap-1" aria-hidden="true">
                                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                                    <span className="w-2 h-2 rounded-full bg-[var(--accent-cool)]" />
                                </span>
                            </button>

                            <AnimatePresence>
                                {paletteMenuOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                                        role="menu"
                                        aria-label="Signature color palettes"
                                        className="glass-chrome absolute right-0 top-[calc(100%+0.6rem)] w-60 rounded-2xl border border-[var(--line-strong)] p-2 shadow-[var(--shadow-lg)] z-[120]"
                                    >
                                        <p className="px-2.5 py-1.5 text-[0.7rem] font-mono font-bold uppercase tracking-wider text-[var(--muted)] border-b border-[var(--line)] mb-1">
                                            Signature Palettes
                                        </p>
                                        <div className="flex flex-col gap-1">
                                            {PALETTES.map((p) => {
                                                const active = palette === p.id;
                                                const swatch = theme === 'light' ? p.light : p.dark;
                                                return (
                                                    <button
                                                        key={p.id}
                                                        type="button"
                                                        role="menuitemradio"
                                                        aria-checked={active}
                                                        onClick={() => {
                                                            setPalette(p.id, true);
                                                            setPaletteMenuOpen(false);
                                                        }}
                                                        className={`flex items-center justify-between gap-2 w-full px-2.5 py-2 rounded-xl text-left text-xs font-semibold cursor-pointer transition ${
                                                            active
                                                                ? 'bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--accent)] border border-[var(--line-strong)]'
                                                                : 'text-[var(--text)] hover:bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] border border-transparent'
                                                        }`}
                                                    >
                                                        <span className="flex items-center gap-2.5 min-w-0">
                                                            <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                                                                <span
                                                                    className="w-2.5 h-2.5 rounded-full"
                                                                    style={{ background: swatch.accent }}
                                                                />
                                                                <span
                                                                    className="w-2.5 h-2.5 rounded-full"
                                                                    style={{ background: swatch.cool }}
                                                                />
                                                            </span>
                                                            <span className="truncate">{p.name}</span>
                                                        </span>
                                                        {active && <Check size={14} weight="bold" aria-hidden="true" />}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Dark / Light Mode Toggle */}
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
                            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
                            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_75%,transparent)] text-[var(--accent)] cursor-pointer hover:border-[var(--line-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.94] transition"
                        >
                            {theme === 'light' ? (
                                <Sun size={18} weight="duotone" aria-hidden="true" />
                            ) : (
                                <Moon size={18} weight="duotone" aria-hidden="true" />
                            )}
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            onClick={() => {
                                triggerHaptic(10);
                                setMobileOpen((v) => !v);
                            }}
                            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-nav-drawer"
                            className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_75%,transparent)] text-[var(--text)] cursor-pointer hover:border-[var(--line-strong)] active:scale-[0.94] transition"
                        >
                            {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
                        </button>
                    </div>
                </nav>

                {/* Mobile Drawer */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            id="mobile-nav-drawer"
                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="glass-chrome pointer-events-auto mx-auto mt-2.5 w-full max-w-[1160px] rounded-2xl border border-[var(--line-strong)] p-3 shadow-[var(--shadow-lg)] lg:hidden"
                        >
                            <div className="flex flex-col gap-1">
                                {NAV_ITEMS.map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleNavClick(item.id);
                                        }}
                                        className={`px-4 py-3 rounded-xl text-sm font-semibold transition ${
                                            activeSection === item.id
                                                ? 'bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] text-[var(--accent)]'
                                                : 'text-[var(--text)] hover:bg-[var(--surface-hover)]'
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMobileOpen(false);
                                        setCommandOpen(true);
                                    }}
                                    className="mt-1 flex items-center justify-between px-4 py-3 rounded-xl border border-[var(--line)] text-sm font-semibold text-[var(--accent)] cursor-pointer"
                                >
                                    <span>Spotlight Command Menu</span>
                                    <MagnifyingGlass size={16} weight="bold" />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    );
}
