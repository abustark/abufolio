import { useState, type FormEvent } from 'react';
import {
    Check,
    CircleNotch,
    Copy,
    EnvelopeSimple,
    FileText,
    GithubLogo,
    LinkedinLogo,
    MapPin,
    PaperPlaneTilt,
} from '@phosphor-icons/react';
import { OWNER } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
    const { setResumeOpen, showToast, triggerHaptic } = usePortfolio();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [roleType, setRoleType] = useState('Data / Analytics Role');
    const [message, setMessage] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [status, setStatus] = useState<SubmitState>('idle');
    const [feedback, setFeedback] = useState('');
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        triggerHaptic(10);
        try {
            await navigator.clipboard.writeText(OWNER.email);
            setCopied(true);
            showToast(`Copied ${OWNER.email}`);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            showToast(`Email: ${OWNER.email}`);
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (honeypot.trim().length > 0) return;

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedMessage = message.trim();

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            setStatus('error');
            setFeedback('Please complete your name, email address, and message.');
            return;
        }

        triggerHaptic([10, 24, 10]);
        setStatus('submitting');
        setFeedback('Sending your message securely...');

        try {
            const payload = new FormData();
            payload.append('name', trimmedName);
            payload.append('email', trimmedEmail);
            payload.append('subject', `[Portfolio] ${roleType} — ${trimmedName}`);
            payload.append('message', trimmedMessage);
            payload.append('_gotcha', honeypot);

            const res = await fetch(OWNER.formspreeUrl, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: payload,
            });

            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            setStatus('success');
            setFeedback("Message delivered — I'll respond shortly via email.");
            setName('');
            setEmail('');
            setMessage('');
            showToast('Inquiry sent successfully', 'Delivered');
        } catch {
            setStatus('error');
            setFeedback(`Unable to deliver via Formspree right now. Please email ${OWNER.email} directly.`);
            showToast('Delivery failed — try direct email', 'Notice');
        }
    };

    return (
        <section id="contact" className="relative py-20 sm:py-24 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="05 · CONTACT"
                    sectionLabel="Hiring & Collaboration"
                    title="Ready for Data Analyst, Analytics Engineering, and Applied AI roles."
                    description="Reach out for interviews, technical walkthroughs, or collaboration across Remote & Hybrid opportunities."
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Direct Info & Social Panel */}
                    <SpotlightCard className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)] mb-4">
                                <span className="live-dot" aria-hidden="true" />
                                <span>{OWNER.availability}</span>
                            </div>

                            <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)] mb-2">
                                Connect directly with {OWNER.name}
                            </h3>
                            <p className="text-sm text-[var(--muted)] leading-relaxed mb-5">
                                {OWNER.currentRole} · Fast replies within 24 hours for full-time opportunities, contract analytics projects, and code discussions.
                            </p>

                            <dl className="space-y-3 text-sm border-t border-[var(--line)] pt-5">
                                <div className="flex items-start justify-between gap-3">
                                    <dt className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Email</dt>
                                    <dd className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-[var(--text)]">
                                        <a href={`mailto:${OWNER.email}`} className="hover:text-[var(--accent)] transition-colors">
                                            {OWNER.email}
                                        </a>
                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            aria-label="Copy email address"
                                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg-soft)] text-[var(--muted)] hover:text-[var(--accent)] cursor-pointer"
                                        >
                                            {copied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="duotone" />}
                                        </button>
                                    </dd>
                                </div>
                                <div className="flex items-start justify-between gap-3">
                                    <dt className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">Locations</dt>
                                    <dd className="text-right text-xs sm:text-sm text-[var(--text)] inline-flex items-center gap-1.5">
                                        <MapPin size={15} weight="duotone" className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                                        <span>{OWNER.targetLocations}</span>
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[var(--line)]">
                            <a
                                href={OWNER.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)] hover:text-[var(--accent)] transition-colors"
                            >
                                <LinkedinLogo size={16} weight="duotone" aria-hidden="true" />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href={OWNER.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)] hover:text-[var(--accent)] transition-colors"
                            >
                                <GithubLogo size={16} weight="duotone" aria-hidden="true" />
                                <span>GitHub</span>
                            </a>
                            <button
                                type="button"
                                onClick={() => {
                                    triggerHaptic(10);
                                    setResumeOpen(true);
                                }}
                                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)] hover:text-[var(--accent)] cursor-pointer transition-colors"
                            >
                                <FileText size={16} weight="duotone" aria-hidden="true" />
                                <span>Resume</span>
                            </button>
                        </div>
                    </SpotlightCard>

                    {/* Formspree Inquiry Form */}
                    <SpotlightCard className="lg:col-span-7 p-6 sm:p-7">
                        <form onSubmit={handleSubmit} noValidate className="space-y-4">
                            {/* Honeypot anti-spam field */}
                            <input
                                type="text"
                                name="_gotcha"
                                value={honeypot}
                                onChange={(e) => setHoneypot(e.target.value)}
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="sr-only"
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <label className="block">
                                    <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                        Your Name *
                                    </span>
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Recruiter or hiring manager"
                                        className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                                    />
                                </label>

                                <label className="block">
                                    <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                        Email Address *
                                    </span>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@company.com"
                                        className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                                    />
                                </label>
                            </div>

                            <label className="block">
                                <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                    Inquiry Topic
                                </span>
                                <select
                                    value={roleType}
                                    onChange={(e) => setRoleType(e.target.value)}
                                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                                >
                                    <option value="Data / Analytics Role">Data / Analytics Role Interview</option>
                                    <option value="ML Data / Applied AI Role">ML Data / Applied AI Role</option>
                                    <option value="Project Deep-Dive">Project Architecture Inquiry</option>
                                    <option value="General Hello">General Connection</option>
                                </select>
                            </label>

                            <label className="block">
                                <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                    Message *
                                </span>
                                <textarea
                                    required
                                    rows={4}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Share role details, interview availability, or project feedback..."
                                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none resize-y"
                                />
                            </label>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold cursor-pointer transition hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--accent), var(--accent-strong))',
                                        color: 'var(--ink)',
                                        boxShadow: '0 8px 24px var(--accent-glow)',
                                    }}
                                >
                                    {status === 'submitting' ? (
                                        <CircleNotch size={17} weight="bold" className="animate-spin" aria-hidden="true" />
                                    ) : (
                                        <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
                                    )}
                                    <span>{status === 'submitting' ? 'Sending...' : 'Send message'}</span>
                                </button>

                                <a
                                    href={`mailto:${OWNER.email}`}
                                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                                >
                                    <EnvelopeSimple size={15} weight="duotone" aria-hidden="true" />
                                    <span>Prefer email? {OWNER.email}</span>
                                </a>
                            </div>

                            <div role="status" aria-live="polite" className="min-h-[1.25rem] font-mono text-xs">
                                {feedback && (
                                    <p
                                        className={
                                            status === 'error'
                                                ? 'text-[var(--danger)]'
                                                : status === 'success'
                                                  ? 'text-[var(--success)]'
                                                  : 'text-[var(--muted)]'
                                        }
                                    >
                                        {feedback}
                                    </p>
                                )}
                            </div>
                        </form>
                    </SpotlightCard>
                </div>
            </div>
        </section>
    );
}
