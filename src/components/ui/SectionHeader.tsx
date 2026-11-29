import type { ReactNode } from 'react';

interface SectionHeaderProps {
    indexLabel: string;
    sectionLabel: string;
    title: string;
    description?: string;
    descriptionNode?: ReactNode;
    rightSlot?: ReactNode;
    stickyRight?: ReactNode;
}

/**
 * Shared sticky sub-navigation strip + section title header used across all portfolio sections.
 */
export function SectionHeader({
    indexLabel,
    sectionLabel,
    title,
    description,
    descriptionNode,
    rightSlot,
    stickyRight,
}: SectionHeaderProps) {
    return (
        <>
            <div
                aria-hidden={!stickyRight}
                className="sticky top-[4.25rem] z-30 -mx-2 sm:-mx-3 mb-8 sm:mb-10 px-2 sm:px-3 pointer-events-none"
            >
                <div className="glass-chrome pointer-events-auto mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--line)] px-4 py-2.5 shadow-[var(--shadow-sm)]">
                    <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[0.72rem] font-bold tracking-[0.14em] uppercase text-[var(--accent)]">
                            {indexLabel}
                        </span>
                        <span className="h-3.5 w-px bg-[var(--line)]" aria-hidden="true" />
                        <span className="text-xs sm:text-[0.82rem] font-semibold text-[var(--text)]">
                            {sectionLabel}
                        </span>
                    </div>
                    {stickyRight && <div className="flex items-center gap-2">{stickyRight}</div>}
                </div>
            </div>

            <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
                <div className="min-w-0">
                    <h2 className="font-display text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--text)]">
                        {title}
                    </h2>
                    {descriptionNode
                        ? descriptionNode
                        : description && (
                              <p className="mt-2.5 max-w-[64ch] text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                                  {description}
                              </p>
                          )}
                </div>
                {rightSlot && <div className="shrink-0">{rightSlot}</div>}
            </div>
        </>
    );
}
