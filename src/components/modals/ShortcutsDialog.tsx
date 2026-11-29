import { useEffect, useRef } from 'react';
import { Keyboard, X } from '@phosphor-icons/react';
import { usePortfolio } from '../../hooks/usePortfolioStore';

const SHORTCUTS = [
    { keys: 'Ctrl / ⌘ + K', desc: 'Open Spotlight Command Palette' },
    { keys: '1 – 5', desc: 'Jump to About / Work / Skills / Experience / Contact' },
    { keys: 'V', desc: 'Toggle Projects Grid / List view' },
    { keys: 'T', desc: 'Switch Dark / Light theme' },
    { keys: 'P', desc: 'Cycle 4 signature color palettes' },
    { keys: 'R', desc: 'Open Resume PDF Quick-Look' },
    { keys: '?', desc: 'Toggle this Keyboard Shortcuts sheet' },
    { keys: 'Esc', desc: 'Close active dialog or palette menu' },
] as const;

export function ShortcutsDialog() {
    const { shortcutsOpen, setShortcutsOpen } = usePortfolio();
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (shortcutsOpen) {
            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [shortcutsOpen]);

    return (
        <dialog
            ref={dialogRef}
            onCancel={() => setShortcutsOpen(false)}
            onClose={() => setShortcutsOpen(false)}
            onClick={(e) => {
                if (e.target === dialogRef.current) setShortcutsOpen(false);
            }}
            aria-labelledby="shortcuts-dialog-title"
            className="native-dialog w-[min(92vw,520px)]"
        >
            <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-4 mb-4">
                    <div className="flex items-center gap-2.5">
                        <Keyboard size={20} weight="duotone" className="text-[var(--accent)]" aria-hidden="true" />
                        <h3 id="shortcuts-dialog-title" className="font-display text-lg font-bold text-[var(--text)]">
                            Keyboard Shortcuts
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShortcutsOpen(false)}
                        aria-label="Close keyboard shortcuts"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
                    >
                        <X size={16} weight="bold" aria-hidden="true" />
                    </button>
                </div>

                <ul className="space-y-2.5">
                    {SHORTCUTS.map((item) => (
                        <li
                            key={item.keys}
                            className="flex items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-xs sm:text-sm"
                        >
                            <span className="text-[var(--muted)]">{item.desc}</span>
                            <kbd className="shrink-0 rounded-md border border-[var(--line-strong)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[0.72rem] font-bold text-[var(--accent)]">
                                {item.keys}
                            </kbd>
                        </li>
                    ))}
                </ul>
            </div>
        </dialog>
    );
}
