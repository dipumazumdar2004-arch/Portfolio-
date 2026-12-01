import { Compass } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="border-b border-slate-800/80 bg-[#020617] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
              01. About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
              {PERSONAL_PROFILE.altTagline}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
              {PERSONAL_PROFILE.aboutNarrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Interests */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/65 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/80 text-emerald-400">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    Core Interests
                  </h3>
                  <p className="text-xs text-slate-400">
                    Where curiosity meets practical engineering
                  </p>
                </div>
              </div>

              <ul className="mt-6 divide-y divide-slate-800/80">
                {PERSONAL_PROFILE.interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-sm font-medium text-slate-200">{interest}</span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
