import { useEffect, useRef } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    GithubLogo,
    Lock,
    X,
} from '@phosphor-icons/react';
import { PROJECTS } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';

export function ProjectDialog() {
    const { openProject, setOpenProject, triggerHaptic } = usePortfolio();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (openProject) {
            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [openProject]);

    const currentIndex = openProject ? PROJECTS.findIndex((p) => p.id === openProject.id) : -1;
    const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
    const nextProject =
        currentIndex >= 0 && currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

    return (
        <dialog
            ref={dialogRef}
            onCancel={() => setOpenProject(null)}
            onClose={() => setOpenProject(null)}
            onClick={(e) => {
                if (e.target === dialogRef.current) setOpenProject(null);
            }}
            aria-labelledby="project-dialog-title"
            className="native-dialog w-[min(94vw,860px)]"
        >
            {openProject && (
                <div className="flex max-h-[88dvh] flex-col">
                    {/* Modal Header */}
                    <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] px-5 sm:px-7 py-4">
                        <div>
                            <p className="font-mono text-[0.72rem] font-bold uppercase tracking-wider text-[var(--accent)]">
                                {openProject.label}
                            </p>
                            <h3
                                id="project-dialog-title"
                                className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[var(--text)]"
                            >
                                {openProject.name}
                            </h3>
                        </div>

                        <button
                            type="button"
                            onClick={() => setOpenProject(null)}
                            aria-label="Close case notes"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)] cursor-pointer"
                        >
                            <X size={18} weight="bold" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Scrollable Body */}
                    <div className="overflow-y-auto px-5 sm:px-7 py-5 space-y-5">
                        <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] aspect-[16/9]">
                            <picture>
                                <source srcSet={openProject.imageWebp} type="image/webp" />
                                <img
                                    src={openProject.imagePng}
                                    alt={openProject.imageAlt}
                                    className="h-full w-full object-cover object-top"
                                />
                            </picture>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
                                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
                                    System Overview
                                </h4>
                                <p className="text-sm text-[var(--text)] leading-relaxed">
                                    {openProject.description}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-4">
                                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
                                    Engineering Architecture
                                </h4>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">
                                    {openProject.focus}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {openProject.metrics.map((metric) => (
                                <span
                                    key={metric}
                                    className="rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] px-3 py-1 font-mono text-xs font-bold text-[var(--accent)]"
                                >
                                    {metric}
                                </span>
                            ))}
                            {openProject.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Modal Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--surface)] px-5 sm:px-7 py-3.5">
                        <div className="flex items-center gap-2">
                            {openProject.liveUrl && (
                                <a
                                    href={openProject.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                        color: 'var(--ink)',
                                    }}
                                >
                                    <span>Open Live App</span>
                                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                                </a>
                            )}
                            {openProject.repoUrl ? (
                                <a
                                    href={openProject.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)]"
                                >
                                    <GithubLogo size={15} weight="duotone" aria-hidden="true" />
                                    <span>View Source</span>
                                </a>
                            ) : openProject.isPrivateRepo ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-2 font-mono text-xs text-[var(--muted)]">
                                    <Lock size={13} weight="duotone" aria-hidden="true" />
                                    <span>Private repository</span>
                                </span>
                            ) : null}
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    triggerHaptic(10);
                                    setOpenProject(prevProject);
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
                            >
                                <ArrowLeft size={13} weight="bold" aria-hidden="true" />
                                <span>{prevProject.shortTitle}</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    triggerHaptic(10);
                                    setOpenProject(nextProject);
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
                            >
                                <span>{nextProject.shortTitle}</span>
                                <ArrowRight size={13} weight="bold" aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </dialog>
    );
}
