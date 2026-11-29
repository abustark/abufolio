import {
    ArrowUp,
    FileText,
    GithubLogo,
    Keyboard,
    LinkedinLogo,
    LinkSimple,
} from '@phosphor-icons/react';
import { OWNER } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';

export function Footer() {
    const {
        setResumeOpen,
        setShortcutsOpen,
        scrollToTarget,
        showToast,
        triggerHaptic,
    } = usePortfolio();

    const handleCopyPortfolioLink = async () => {
        triggerHaptic(10);
        const url = typeof window !== 'undefined' ? window.location.origin : OWNER.siteUrl;
        try {
            await navigator.clipboard.writeText(url);
            showToast('Portfolio URL copied to clipboard', 'Link');
        } catch {
            showToast(OWNER.siteUrl);
        }
    };

    return (
        <footer className="border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_90%,var(--surface))] px-4 sm:px-6 py-10">
            <div className="mx-auto flex w-full max-w-[1160px] flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] font-display text-sm font-black text-[var(--accent)]">
                            A
                        </span>
                        <p className="font-display text-sm sm:text-base font-bold text-[var(--text)]">
                            © 2026 ABu · {OWNER.name}
                        </p>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--muted)]">
                        {OWNER.roleTitle} · {OWNER.currentRole} · Engineered with React, Three.js, Lenis &amp; GSAP.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <a
                        href={OWNER.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] transition-colors"
                    >
                        <LinkedinLogo size={14} weight="duotone" aria-hidden="true" />
                        <span>LinkedIn</span>
                    </a>

                    <a
                        href={OWNER.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] transition-colors"
                    >
                        <GithubLogo size={14} weight="duotone" aria-hidden="true" />
                        <span>GitHub</span>
                    </a>

                    <button
                        type="button"
                        onClick={() => {
                            triggerHaptic(10);
                            setResumeOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] cursor-pointer transition-colors"
                    >
                        <FileText size={14} weight="duotone" aria-hidden="true" />
                        <span>Resume</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleCopyPortfolioLink}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] cursor-pointer transition-colors"
                    >
                        <LinkSimple size={14} weight="duotone" aria-hidden="true" />
                        <span>Copy link</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setShortcutsOpen(true)}
                        aria-label="Open keyboard shortcuts"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] cursor-pointer transition-colors"
                    >
                        <Keyboard size={14} weight="duotone" aria-hidden="true" />
                        <span>?</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            triggerHaptic(10);
                            scrollToTarget('#home');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] cursor-pointer transition hover:-translate-y-0.5"
                    >
                        <ArrowUp size={13} weight="bold" aria-hidden="true" />
                        <span>Top</span>
                    </button>
                </div>
            </div>
        </footer>
    );
}
