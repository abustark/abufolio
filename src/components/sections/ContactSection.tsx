import { useState, type FormEvent } from 'react';
import {
    CircleNotch,
    EnvelopeSimple,
    GithubLogo,
    LinkedinLogo,
    PaperPlaneTilt,
} from '@phosphor-icons/react';
import { OWNER } from '../../data/portfolio';
import { usePortfolio } from '../../hooks/usePortfolioStore';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
    const { showToast, triggerHaptic } = usePortfolio();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [status, setStatus] = useState<SubmitState>('idle');
    const [feedback, setFeedback] = useState('');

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
        <section id="contact" aria-labelledby="contact-title" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6">
            <div className="mx-auto w-full max-w-[1160px]">
                <SectionHeader
                    indexLabel="05 / contact"
                    sectionLabel="Get In Touch"
                    title="Get In Touch"
                    descriptionNode={
                        <p className="mt-2.5 max-w-[68ch] text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                            Open to <strong className="text-[var(--text)] font-semibold">Data &amp; Analytics Engineer</strong>,{' '}
                            <strong className="text-[var(--text)] font-semibold">Data Analyst</strong>,{' '}
                            <strong className="text-[var(--text)] font-semibold">Database / SQL Developer</strong>, and{' '}
                            <strong className="text-[var(--text)] font-semibold">Applied AI</strong> roles — prioritizing Remote and Hybrid opportunities (Madurai, Coimbatore, Chennai). Feel free to connect directly via email or LinkedIn.
                        </p>
                    }
                />

                <SpotlightCard className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                    <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                        <div>
                            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2">
                                Direct channels
                            </p>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)] mb-2">
                                {OWNER.name}
                            </h3>
                            <p className="text-sm text-[var(--muted)] leading-relaxed">
                                {OWNER.currentRole} · Fast replies for Data, Analytics, SQL, and Applied AI opportunities.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[var(--line)]">
                            <a
                                href={`mailto:${OWNER.email}`}
                                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)] hover:text-[var(--accent)] transition-colors"
                            >
                                <EnvelopeSimple size={15} weight="duotone" aria-hidden="true" />
                                <span>{OWNER.email}</span>
                            </a>
                            <a
                                href={OWNER.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)] hover:text-[var(--accent)] transition-colors"
                            >
                                <LinkedinLogo size={15} weight="duotone" aria-hidden="true" />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href={OWNER.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--line-strong)] hover:text-[var(--accent)] transition-colors"
                            >
                                <GithubLogo size={15} weight="duotone" aria-hidden="true" />
                                <span>GitHub</span>
                            </a>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-4">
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
                            <label className="block" htmlFor="contact-name">
                                <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                    Name
                                </span>
                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    autoComplete="name"
                                    maxLength={80}
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your name"
                                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                                />
                            </label>

                            <label className="block" htmlFor="contact-email">
                                <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                    Email
                                </span>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    maxLength={120}
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@company.com"
                                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
                                />
                            </label>
                        </div>

                        <label className="block" htmlFor="contact-message">
                            <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                                Message
                            </span>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={4}
                                maxLength={2000}
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Describe the role, project, or data challenge..."
                                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none resize-y"
                            />
                        </label>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <button
                                type="submit"
                                id="contact-submit"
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

                            <p className="font-mono text-xs text-[var(--muted)]">
                                Form delivery is instant via Formspree. Direct email: {OWNER.email}
                            </p>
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
        </section>
    );
}
