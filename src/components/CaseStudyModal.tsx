import { useEffect } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectImage } from './ProjectImage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBookSimilar: (project: ProjectItem) => void;
}

export function CaseStudyModal({ project, onClose, onBookSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-container-lowest/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-surface-container-low border border-outline-variant/40 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-surface-container-low/95 backdrop-blur-md border-b border-outline-variant/30">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-primary">
            <span>Case Study Audit</span>
            <span aria-hidden="true">·</span>
            <span className="text-on-surface-variant">{project.domain}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/40 flex items-center justify-center text-on-surface hover:text-primary hover:border-primary/50 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Visual Showcase */}
        <div className="relative h-64 sm:h-80 w-full bg-surface-container-lowest overflow-hidden">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            fallbackLabel={project.shortTitle}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/30 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-wider text-secondary mb-1">
                {project.primaryLabel}
              </p>
              <h2
                id="case-study-modal-title"
                className="font-display text-[24px] sm:text-[32px] font-bold text-on-surface leading-tight"
              >
                {project.title}
              </h2>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-[13px] font-bold hover:bg-primary-fixed transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit Live Store</span>
              <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
            </a>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <p className="text-[16px] text-on-surface-variant leading-relaxed">
            {project.description}
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-lg bg-surface-container border border-outline-variant/25"
              >
                <span className="text-[11px] uppercase tracking-wider text-on-surface-variant block">
                  {metric.label}
                </span>
                <span className="font-display text-[22px] font-bold text-primary tabular-nums block mt-1">
                  {metric.value}
                </span>
                <span className="text-[12px] text-on-surface-variant block mt-0.5">
                  {metric.detail}
                </span>
              </div>
            ))}
          </div>

          {/* Challenge / Execution / Impact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-lg bg-surface-container border border-outline-variant/25 flex flex-col gap-3">
              <h3 className="font-display text-[17px] font-bold text-on-surface">
                Client Challenge
              </h3>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                {project.auditSummary.challenge}
              </p>
              <h3 className="font-display text-[17px] font-bold text-on-surface pt-2">
                Measured Outcome
              </h3>
              <p className="text-[14px] text-primary leading-relaxed">
                {project.auditSummary.impact}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-surface-container border border-outline-variant/25 flex flex-col gap-3">
              <h3 className="font-display text-[17px] font-bold text-on-surface">
                Engineering &amp; UX Execution
              </h3>
              <ul className="flex flex-col gap-2.5">
                {project.auditSummary.execution.map((step) => (
                  <li key={step} className="flex items-start gap-2 text-[14px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack + CTA */}
          <div className="pt-4 border-t border-outline-variant/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-[12px] uppercase tracking-wider text-outline">
              {project.tags.join(' · ')}
            </div>
            <button
              type="button"
              onClick={() => onBookSimilar(project)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-primary-fixed text-[14px] font-bold hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request Similar Build</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
