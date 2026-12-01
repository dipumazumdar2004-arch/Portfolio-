import type { ReactNode } from 'react';
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  QrCode,
  SearchCheck,
} from 'lucide-react';
import { AXIOSCRIPT_DATA } from '../data/portfolioData';

const SERVICE_ICONS: Record<string, ReactNode> = {
  '01': <Globe className="h-5 w-5" aria-hidden="true" />,
  '02': <Cpu className="h-5 w-5" aria-hidden="true" />,
  '03': <Layers className="h-5 w-5" aria-hidden="true" />,
  '04': <QrCode className="h-5 w-5" aria-hidden="true" />,
  '05': <SearchCheck className="h-5 w-5" aria-hidden="true" />,
};

export default function Axioscript() {
  return (
    <section
      id="axioscript"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#020617] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Split with Official Axioscript Emblem */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 p-2">
                <img
                  src={AXIOSCRIPT_DATA.logoUrl}
                  alt="Axioscript Logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-xs font-medium text-emerald-400 tabular-nums">
                  03. Company &amp; Initiative
                </p>
                <p className="mt-0.5 text-sm font-medium text-slate-300">
                  {AXIOSCRIPT_DATA.companyName} · Co-Founded Technology Initiative
                </p>
              </div>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
              {AXIOSCRIPT_DATA.sectionTitle}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {AXIOSCRIPT_DATA.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              <span>Explore Axioscript Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={AXIOSCRIPT_DATA.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-medium text-sky-300 transition-colors duration-150 hover:border-blue-500/60 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Visit axioscript.ai.studio</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 5 Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AXIOSCRIPT_DATA.services.map((service) => (
            <article
              key={service.index}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/65 p-6 transition-colors duration-150 hover:border-blue-500/45"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/80 text-sky-400">
                    {SERVICE_ICONS[service.index]}
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-slate-100">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-slate-800/80 pt-4 text-sm text-slate-200">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* Official Axioscript Website Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-blue-950/30 p-6">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={AXIOSCRIPT_DATA.logoUrl}
                  alt="Axioscript emblem"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 object-contain"
                />
                <p className="font-mono text-xs text-sky-300">Official Website</p>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-50">
                {AXIOSCRIPT_DATA.companyName} Online
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Explore our official company platform to learn more about our digital ecosystem
                and business software offerings.
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-4 text-xs">
              <div>
                <span className="block text-slate-400">Company Website</span>
                <a
                  href={AXIOSCRIPT_DATA.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sky-300 underline decoration-blue-500/50 underline-offset-4 hover:text-white"
                >
                  <span>{AXIOSCRIPT_DATA.websiteUrl}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div>
                <span className="block text-slate-400">Social Profile</span>
                <span className="text-slate-300">{AXIOSCRIPT_DATA.socialPlaceholder}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
