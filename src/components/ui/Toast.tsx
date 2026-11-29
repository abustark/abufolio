import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle } from '@phosphor-icons/react';
import { usePortfolio } from '../../hooks/usePortfolioStore';

export function Toast() {
    const { toast, reducedMotion } = usePortfolio();

    return (
        <div
            aria-live="polite"
            aria-atomic="true"
            className="pointer-events-none fixed bottom-5 left-1/2 z-[280] -translate-x-1/2 px-4"
        >
            <AnimatePresence mode="wait">
                {toast && (
                    <motion.div
                        key={toast.id}
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        role="status"
                        className="glass-chrome pointer-events-auto flex items-center gap-2.5 rounded-full border border-[var(--line-strong)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text)] shadow-[var(--shadow-lg)]"
                    >
                        <CheckCircle size={17} weight="fill" className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                        <span>{toast.message}</span>
                        {toast.badge && (
                            <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] px-2 py-0.5 font-mono text-[0.68rem] font-bold uppercase text-[var(--accent)]">
                                {toast.badge}
                            </span>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
