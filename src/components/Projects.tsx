import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { FEATURED_PROJECTS, type PortfolioProject } from '../data/portfolioData';
import QrCodePreview from './QrCodePreview';
import ProjectModal from './ProjectModal';

const CATEGORIES = [
  'All Projects',
  'Business Software / ERP',
  'Healthcare Digital Solution',
  'Web Development / Digital Solution',
] as const;

interface ProjectsProps {
  onSelectProjectInquiry: (projectTitle: string) => void;
}

export default function Projects({ onSelectProjectInquiry }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All Projects');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeCategory === 'All Projects'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="border-b border-slate-800/80 bg-[#060C1A] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-sky-400 tabular-nums">
              04. Featured Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-4xl">
              Real-world solutions built through Axioscript.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Software and web solutions created for local businesses—structured for clarity,
              reliability, and practical daily use.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const shortLabel =
                category === 'All Projects'
                  ? 'All'
                  : category === 'Business Software / ERP'
                    ? 'Business ERP'
                    : category === 'Healthcare Digital Solution'
                      ? 'Healthcare'
                      : 'Web & QR';
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-slate-100'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/70 transition-colors duration-150 hover:border-blue-500/50"
              >
                <div>
                  {/* Mockup / Screenshot Preview */}
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-slate-800/80 bg-slate-950">
                    {!hasFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 p-6 text-center">
                        <Layers className="h-8 w-8 text-sky-400" aria-hidden="true" />
                        <p className="mt-3 text-sm font-semibold text-slate-200">
                          {project.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">Screenshot Placeholder</p>
                      </div>
                    )}

                    {/* Subtle QR inset for Restaurant Menu */}
                    {project.hasQrPreview && (
                      <div className="absolute right-3 bottom-3 shadow-xl">
                        <QrCodePreview size={56} />
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-medium text-sky-400">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-400">{project.company}</span>
                      <span className="ml-auto font-mono text-slate-500 tabular-nums">
                        {project.index}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-slate-100">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.fullDescription}
                    </p>

                    {/* Confirmed Highlights */}
                    <div className="mt-5 border-t border-slate-800/80 pt-4">
                      <p className="text-xs font-medium text-slate-400">Confirmed Scope</p>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
                        {project.confirmedFeatures.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies placeholder */}
                    <div className="mt-4 border-t border-slate-800/60 pt-3">
                      <p className="text-xs text-slate-400">
                        Stack:{' '}
                        <span className="font-mono text-slate-300">
                          {project.technologies.join(' · ')}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="border-t border-slate-800/80 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-950/75 px-4 py-2 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-blue-500/60 hover:text-sky-300"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={onSelectProjectInquiry}
      />
    </section>
  );
}
