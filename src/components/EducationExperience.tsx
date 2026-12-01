import { GraduationCap, Rocket } from 'lucide-react';
import { EDUCATION_DATA, ENTREPRENEURSHIP_DATA } from '../data/portfolioData';

export default function EducationExperience() {
  return (
    <section id="experience" className="border-b border-slate-800/80 bg-[#020617] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Education Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
              05. Education
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance">
              Academic Foundation
            </h2>

            <div className="mt-8 rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/80 text-sky-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-emerald-400">
                    {EDUCATION_DATA.status}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-slate-100">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-300">
                    {EDUCATION_DATA.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {EDUCATION_DATA.sessionPlaceholder}
                  </p>
                </div>
              </div>

              <p className="mt-6 border-t border-slate-800/80 pt-5 text-sm leading-relaxed text-slate-300">
                {EDUCATION_DATA.mindsetSummary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-800/60 pt-4 text-xs text-slate-400">
                {EDUCATION_DATA.editableHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Entrepreneurship & Real-World Experience Column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium text-emerald-400 tabular-nums">
              06. Venture &amp; Practice
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance">
              {ENTREPRENEURSHIP_DATA.sectionTitle}
            </h2>

            <div className="mt-8 rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/80 text-emerald-400">
                  <Rocket className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-100">
                    {ENTREPRENEURSHIP_DATA.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {ENTREPRENEURSHIP_DATA.description}
                  </p>
                </div>
              </div>

              {/* Three Real Project Examples */}
              <div className="mt-6 border-t border-slate-800/80 pt-6">
                <h4 className="text-xs font-medium text-slate-400">
                  Selected Axioscript Work Examples
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {ENTREPRENEURSHIP_DATA.projectExamples.map((example) => (
                    <div
                      key={example.title}
                      className="rounded-xl border border-slate-800/80 bg-slate-950/65 p-4"
                    >
                      <p className="font-display text-sm font-semibold text-slate-100">
                        {example.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {example.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Experience Competencies */}
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <h4 className="text-xs font-medium text-slate-400">
                  Key Areas of Practical Growth
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {ENTREPRENEURSHIP_DATA.focusAreas.map((area, idx) => (
                    <span key={area}>
                      {area}
                      {idx < ENTREPRENEURSHIP_DATA.focusAreas.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
