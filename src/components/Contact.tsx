import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactProps {
  prefilledSubject?: string;
}

export default function Contact({ prefilledSubject = '' }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
    }
  }, [prefilledSubject]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message. Please check your details.');
        return;
      }

      setStatus('success');
      setFeedback(
        data.message || 'Thank you for reaching out. Your message has been received.'
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error while submitting your inquiry. Please try again.');
    }
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: CONTACT_INFO.email,
      displayValue: CONTACT_INFO.email,
      icon: <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />,
      copyable: true,
      href: `mailto:${CONTACT_INFO.email}`,
      external: false,
    },
    {
      key: 'phone',
      label: 'Mobile',
      value: CONTACT_INFO.phone,
      displayValue: CONTACT_INFO.phone,
      icon: <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />,
      copyable: true,
      href: `tel:${CONTACT_INFO.phone}`,
      external: false,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: CONTACT_INFO.linkedin,
      displayValue: 'linkedin.com/in/dipu-mazumdar-5bb40b37b',
      icon: <Linkedin className="h-4 w-4 text-sky-400" aria-hidden="true" />,
      copyable: true,
      href: CONTACT_INFO.linkedin,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub (Placeholder)',
      value: CONTACT_INFO.githubPlaceholder,
      displayValue: CONTACT_INFO.githubPlaceholder,
      icon: <Github className="h-4 w-4 text-sky-400" aria-hidden="true" />,
      copyable: true,
      href: undefined as string | undefined,
      external: false,
    },
    {
      key: 'axioscript',
      label: 'Axioscript Website',
      value: CONTACT_INFO.axioscriptWebsite,
      displayValue: CONTACT_INFO.axioscriptWebsite,
      icon: <Building2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />,
      copyable: false,
      href: CONTACT_INFO.axioscriptWebsite,
      external: true,
    },
  ];

  return (
    <section id="contact" className="bg-[#020617] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: CTA & Contact Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
              08. Contact &amp; Collaboration
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
              {CONTACT_INFO.ctaHeadline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Open to freelance projects, local business digitalization through Axioscript,
              internships, and collaborative software work.
            </p>

            <div className="mt-8 space-y-3">
              {contactItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="inline-flex max-w-full items-center gap-1.5 truncate text-sm font-medium text-sky-300 hover:text-white"
                        >
                          <span className="truncate">{item.displayValue}</span>
                          {item.external && (
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-medium text-slate-200">
                          {item.displayValue}
                        </p>
                      )}
                    </div>
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value)}
                      aria-label={`Copy ${item.label}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-600 hover:text-sky-300"
                    >
                      {copiedKey === item.key ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Send a Direct Message
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Submissions are handled securely through the server endpoint at{' '}
                <span className="font-mono text-slate-300">/api/contact</span>.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-lg border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  maxLength={150}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry, collaboration, or opportunity"
                  className="mt-2 w-full rounded-lg border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your business goal, project idea, or role..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Update email delivery keys in environment secrets anytime.
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
