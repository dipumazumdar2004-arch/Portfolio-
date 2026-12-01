import type { ReactNode } from 'react';
import {
  Briefcase,
  Code2,
  Database,
  Globe,
  TrendingUp,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, ReactNode> = {
  'web-development': <Globe className="h-5 w-5" aria-hidden="true" />,
  'software-development': <Code2 className="h-5 w-5" aria-hidden="true" />,
  'data-management': <Database className="h-5 w-5" aria-hidden="true" />,
  'digital-marketing': <TrendingUp className="h-5 w-5" aria-hidden="true" />,
  'professional-skills': <Briefcase className="h-5 w-5" aria-hidden="true" />,
};

export default function Skills() {
  return (
    <section id="skills" className="border-b border-slate-800/80 bg-[#060C1A] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
            02. Skills &amp; Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
            Practical capabilities across web, software, data, and strategy.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Focused on clear execution, structured data handling, and dependable business software.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 transition-colors duration-150 hover:border-blue-500/50"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/80 text-sky-400">
                    {CATEGORY_ICONS[category.id]}
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {category.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-slate-100">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {category.summary}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between text-sm font-medium text-slate-200"
                  >
                    <span>{skill}</span>
                    <span aria-hidden="true" className="text-emerald-400">
                      —
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
