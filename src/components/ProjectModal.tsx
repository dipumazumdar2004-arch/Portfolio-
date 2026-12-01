import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import QrCodePreview from './QrCodePreview';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export default function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#060D1C] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <p className="text-xs font-medium text-sky-400">
              {project.category} <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>{' '}
              {project.company}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-slate-50 sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Visual Showcase */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 p-6 text-center">
              <Layers className="h-10 w-10 text-sky-400" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-slate-200">
                {project.title}
              </p>
              <p className="mt-1 text-xs text-slate-400">{project.imageCaption}</p>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 px-4 py-2.5 text-xs text-slate-400">
            <span>{project.imageCaption}</span>
          </div>
        </div>

        {/* Overview */}
        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-display text-base font-semibold text-slate-100">
              Project Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.fullDescription}
            </p>
          </div>

          {/* Confirmed Features + QR Visual if applicable */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-5">
              <h4 className="font-display text-sm font-semibold text-emerald-400">
                Confirmed Project Scope
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.confirmedFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.hasQrPreview ? (
              <div className="flex flex-col items-start justify-between rounded-xl border border-slate-800/90 bg-slate-900/60 p-5">
                <div>
                  <h4 className="font-display text-sm font-semibold text-sky-400">
                    QR Access Preview
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    Customers scan a table QR code to open the restaurant&apos;s digital menu on their phone.
                  </p>
                </div>
                <div className="mt-4">
                  <QrCodePreview size={88} />
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-950/50 p-5">
                <h4 className="font-display text-sm font-semibold text-slate-200">
                  Configurable / Editable Modules
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {project.configurableNote}
                </p>
                {project.configurableModules && (
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                    {project.configurableModules.map((mod) => (
                      <li key={mod}>· {mod}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Technologies Placeholder */}
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/45 p-5">
            <h4 className="font-display text-sm font-semibold text-slate-200">
              Technologies Used
            </h4>
            <p className="mt-1.5 text-xs text-slate-400">{project.technologiesNote}</p>
            <p className="mt-2 font-mono text-xs text-sky-400">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
          <p className="text-xs text-slate-400">
            Editable in <span className="font-mono text-slate-300">src/data/portfolioData.ts</span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onInquire(project.title);
                onClose();
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <span>Inquire About This Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
