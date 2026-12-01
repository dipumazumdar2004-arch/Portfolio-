import { Award } from 'lucide-react';
import { ACHIEVEMENTS_PLACEHOLDERS } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="border-b border-slate-800/80 bg-[#060C1A] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
            07. Milestones &amp; Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
            Achievements &amp; Certifications
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Structured placeholders ready for academic honors, verified certificates, workshops,
            technical training, and awards as you add them.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS_PLACEHOLDERS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/55 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-sky-400">{item.category}</span>
                  <Award className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.descriptionPlaceholder}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                <span>{item.issuerPlaceholder}</span>
                <span className="font-mono text-slate-500">{item.datePlaceholder}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
