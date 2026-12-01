import { useState } from 'react';
import { ArrowRight, Download, ExternalLink, User } from 'lucide-react';
import { AXIOSCRIPT_DATA, PERSONAL_PROFILE } from '../data/portfolioData';
import { downloadPortfolioPdf } from '../utils/exportPortfolioPdf';

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadPdf = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await downloadPortfolioPdf();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-800/80 bg-black scientific-grid"
    >
      {/* Axioscript-aligned subtle blue & emerald atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-500/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-sky-400">
                Physics Master&apos;s Student <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span> Developer <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span> Co-Founder of Axioscript
              </p>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl lg:text-6xl">
                {PERSONAL_PROFILE.name}
              </h1>

              <p className="mt-4 font-display text-lg font-medium text-emerald-400 text-balance sm:text-xl">
                {PERSONAL_PROFILE.tagline}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {PERSONAL_PROFILE.heroIntroduction}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-950/90 px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-sky-400/60 hover:text-sky-300 whitespace-nowrap shrink-0"
              >
                <span>Contact Me</span>
              </a>

              <a
                href={AXIOSCRIPT_DATA.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-800 bg-black/90 px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-emerald-400/60 hover:text-emerald-300 whitespace-nowrap shrink-0"
              >
                <span>Visit Axioscript</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isExporting}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#0A0A0E] px-5 py-3 text-sm font-medium text-sky-300 transition-colors duration-150 hover:border-blue-500/60 hover:text-white disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{isExporting ? 'Preparing PDF...' : 'Download PDF'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Portrait Placeholder Card matching column height */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950 sm:min-h-[420px]">
              {!imgError ? (
                <img
                  src={PERSONAL_PROFILE.photoUrl}
                  alt={PERSONAL_PROFILE.photoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-zinc-700/80 bg-black text-sky-400">
                    <User className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-slate-100">
                    {PERSONAL_PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {PERSONAL_PROFILE.photoCaption}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent p-5 pt-16">
                <p className="text-xs font-medium text-slate-200">
                  {PERSONAL_PROFILE.name} <span aria-hidden="true" className="mx-1 text-slate-500">·</span> {PERSONAL_PROFILE.university}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {PERSONAL_PROFILE.photoCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Identity Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-zinc-800/80 rounded-2xl border border-zinc-800/80 surface-glass sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-5">
            <p className="text-xs font-medium text-slate-400">Academic Background</p>
            <p className="mt-1.5 font-display text-base font-semibold text-slate-100">
              {PERSONAL_PROFILE.degree}
            </p>
            <p className="mt-0.5 text-sm text-sky-400">
              {PERSONAL_PROFILE.university} · {PERSONAL_PROFILE.degreeStatus}
            </p>
          </div>

          <div className="px-6 py-5">
            <p className="text-xs font-medium text-slate-400">Entrepreneurship</p>
            <p className="mt-1.5 font-display text-base font-semibold text-slate-100">
              {PERSONAL_PROFILE.companyRole} — {PERSONAL_PROFILE.company}
            </p>
            <p className="mt-0.5 text-sm text-emerald-400">
              Websites &amp; Software for Local Businesses
            </p>
          </div>

          <div className="px-6 py-5">
            <p className="text-xs font-medium text-slate-400">Core Approach</p>
            <p className="mt-1.5 font-display text-base font-semibold text-slate-100">
              Scientific Thinking to Software
            </p>
            <p className="mt-0.5 text-sm text-slate-300">
              Practical Digital Systems Built for Clarity
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
