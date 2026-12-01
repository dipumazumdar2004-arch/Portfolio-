import { useState } from 'react';
import { AXIOSCRIPT_DATA, CONTACT_INFO, PERSONAL_PROFILE } from '../data/portfolioData';
import { downloadPortfolioPdf } from '../utils/exportPortfolioPdf';

export default function Footer() {
  const currentYear = new Date().getFullYear();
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
    <footer className="border-t border-zinc-800/80 bg-black py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <img
                src={AXIOSCRIPT_DATA.logoUrl}
                alt="Axioscript logo"
                referrerPolicy="no-referrer"
                className="h-8 w-8 object-contain"
              />
              <div>
                <p className="font-display text-lg font-semibold text-slate-100">
                  {PERSONAL_PROFILE.name}
                </p>
                <p className="text-xs text-sky-400">
                  {PERSONAL_PROFILE.companyRole} of {PERSONAL_PROFILE.company}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-400">{PERSONAL_PROFILE.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-300">
                Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#about" className="transition-colors hover:text-sky-300">
                    About
                  </a>
                </li>
                <li>
                  <a href="#skills" className="transition-colors hover:text-sky-300">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#axioscript" className="transition-colors hover:text-sky-300">
                    Axioscript
                  </a>
                </li>
                <li>
                  <a href="#projects" className="transition-colors hover:text-sky-300">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-sky-300">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-300">
                Company &amp; Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href={AXIOSCRIPT_DATA.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-emerald-300"
                  >
                    Axioscript Website
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-sky-300"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="transition-colors hover:text-sky-300"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="transition-colors hover:text-sky-300"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={isExporting}
                    className="text-left text-sky-400 transition-colors hover:text-sky-300 disabled:opacity-60"
                  >
                    {isExporting ? 'Preparing PDF...' : 'Download Portfolio PDF'}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {PERSONAL_PROFILE.name}. All rights reserved.
          </p>
          <p>
            {PERSONAL_PROFILE.university} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
            {PERSONAL_PROFILE.company}
          </p>
        </div>
      </div>
    </footer>
  );
}
