import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, DownloadSimple, FilePdf, X } from '@phosphor-icons/react';
import { OWNER, RESUME_PLAINTEXT } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';

export function ResumeDialog() {
    const { resumeOpen, setResumeOpen, showToast, triggerHaptic } = usePortfolio();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (resumeOpen) {
            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [resumeOpen]);

    const handleCopyText = async () => {
        triggerHaptic(10);
        try {
            await navigator.clipboard.writeText(RESUME_PLAINTEXT);
            setCopied(true);
            showToast('Resume summary copied to clipboard', 'Resume');
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            showToast('Unable to access clipboard');
        }
    };

    return (
        <dialog
            ref={dialogRef}
            onCancel={() => setResumeOpen(false)}
            onClose={() => setResumeOpen(false)}
            onClick={(e) => {
                if (e.target === dialogRef.current) setResumeOpen(false);
            }}
            aria-labelledby="resume-dialog-title"
            className="native-dialog w-[min(94vw,920px)]"
        >
            <div className="flex max-h-[88dvh] flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 sm:px-6 py-4">
                    <div className="flex items-center gap-2.5">
                        <FilePdf size={20} weight="duotone" className="text-[var(--accent)]" aria-hidden="true" />
                        <h3 id="resume-dialog-title" className="font-display text-lg sm:text-xl font-bold text-[var(--text)]">
                            {OWNER.name} — Resume Quick-Look
                        </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={handleCopyText}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)] cursor-pointer"
                        >
                            {copied ? <Check size={14} weight="bold" className="text-[var(--success)]" /> : <Copy size={14} weight="duotone" />}
                            <span>{copied ? 'Copied' : 'Copy text'}</span>
                        </button>

                        <a
                            href={OWNER.resumePdf}
                            download="Basith_AbuSyed_Resume.pdf"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)]"
                        >
                            <DownloadSimple size={14} weight="bold" aria-hidden="true" />
                            <span>Download</span>
                        </a>

                        <a
                            href={OWNER.resumePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold"
                            style={{
                                background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                color: 'var(--ink)',
                            }}
                        >
                            <span>New tab</span>
                            <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </a>

                        <button
                            type="button"
                            onClick={() => setResumeOpen(false)}
                            aria-label="Close resume dialog"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)] hover:text-[var(--text)] cursor-pointer"
                        >
                            <X size={16} weight="bold" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {resumeOpen && (
                    <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                        <iframe
                            src={OWNER.resumePdf}
                            title={`${OWNER.name} Resume PDF`}
                            className="h-[60dvh] w-full rounded-xl border border-[var(--line)] bg-white"
                        />
                        <details className="rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] p-3.5 text-xs">
                            <summary className="cursor-pointer font-mono font-bold text-[var(--accent)]">
                                Plain-text ATS summary (if embedded PDF is blocked)
                            </summary>
                            <pre className="mt-3 whitespace-pre-wrap font-mono text-xs text-[var(--muted)] leading-relaxed">
                                {RESUME_PLAINTEXT}
                            </pre>
                        </details>
                    </div>
                )}
            </div>
        </dialog>
    );
}
