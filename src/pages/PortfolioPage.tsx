import { useState } from 'react';
import {
  PageId,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from '../data/portfolioData';
import { ProjectImage } from '../components/ProjectImage';

interface PortfolioPageProps {
  onNavigate: (page: PageId, options?: { scrollToBooking?: boolean }) => void;
  onOpenProject: (project: ProjectItem) => void;
}

const PORTFOLIO_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects (3)' },
  { id: 'shopify', label: 'Shopify E-Commerce' },
  { id: 'wordpress', label: 'WordPress / WooCommerce' },
  { id: 'frontend', label: 'Custom Front-End' },
];

export function PortfolioPage({ onNavigate, onOpenProject }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  return (
    <div className="flex flex-col w-full">
      {/* Ambient Glow Decorator */}
      <div className="relative w-full max-w-[1240px] mx-auto px-5 sm:px-8 overflow-hidden pointer-events-none -mb-32">
        <div className="w-[500px] h-[500px] rounded-full bg-primary-container/30 blur-[130px] -top-24 -left-20 absolute" />
        <div className="w-[400px] h-[400px] rounded-full bg-secondary-container/20 blur-[110px] top-10 right-0 absolute" />
      </div>

      {/* Header & Page Intro Section */}
      <section className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-12 pb-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-primary mb-3">
            Web Developer (Front-End &amp; Back-End), Graphic Designer &amp; Digital Marketer
          </p>

          <h1 className="font-display text-[36px] sm:text-[44px] leading-[1.1] font-bold text-on-surface tracking-tight [text-wrap:balance]">
            Featured E-Commerce &amp; <span className="text-primary">Web Projects</span>
          </h1>

          <p className="text-[17px] text-on-surface-variant mt-4 max-w-2xl leading-relaxed">
            Live, production-ready online stores and high-converting platforms built by EMAN.
          </p>

          {/* Client Metrics Quick-Bar */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 py-3 px-6 rounded-full bg-surface-container-low border border-outline-variant/35 text-[13px] font-medium text-on-surface">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
              <span className="tabular-nums">3 Live Production Stores</span>
            </div>
            <span className="text-outline hidden sm:inline" aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">thumb_up</span>
              <span className="tabular-nums">100% Client Satisfaction</span>
            </div>
            <span className="text-outline hidden sm:inline" aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[18px]">public</span>
              <span>UAE &amp; Global E-Commerce</span>
            </div>
          </div>
        </div>

        {/* Category Filter Switcher */}
        <div className="mt-10 flex items-center justify-center">
          <div
            role="tablist"
            aria-label="Filter projects by platform"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-surface-container-low border border-outline-variant/40"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isSelected = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary-container text-primary-fixed font-bold shadow-md'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Case Studies Grid */}
      <section className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {visibleProjects.map((project, index) => {
            const isFeaturedWide = index === 0;

            if (isFeaturedWide) {
              return (
                <article
                  key={project.id}
                  className="md:col-span-12 group rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/40 text-on-surface shadow-xl transition-all duration-200 hover:border-primary/50"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
                    <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
                      <div className="flex flex-col gap-3">
                        <p className="text-[12px] font-semibold uppercase tracking-wider text-secondary-fixed">
                          {project.tags.join(' · ')}
                        </p>
                        <h2 className="font-display text-[28px] sm:text-[36px] leading-[1.15] font-bold text-on-surface tracking-tight">
                          <button
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="text-left hover:text-primary transition-colors cursor-pointer"
                          >
                            {project.title}
                          </button>
                        </h2>
                        <p className="text-[15px] text-on-surface-variant leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-surface-container border border-outline-variant/30 mb-6">
                          <div>
                            <div className="font-display text-[22px] font-bold text-secondary-fixed">
                              {project.metrics[0].value}
                            </div>
                            <div className="text-[13px] text-on-surface-variant">
                              {project.metrics[0].detail}
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 font-display text-[22px] font-bold text-secondary-fixed tabular-nums">
                              <span>{project.metrics[1].value}</span>
                              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-primary">
                                verified
                              </span>
                            </div>
                            <div className="text-[13px] text-on-surface-variant">
                              {project.metrics[1].detail}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[14px] font-bold text-on-primary bg-primary hover:bg-primary-fixed shadow-[0_8px_20px_-4px_rgba(149,211,186,0.3)] transition-all whitespace-nowrap"
                          >
                            <span>View Live Store</span>
                            <span className="material-symbols-outlined text-[16px]">
                              arrow_outward
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[14px] font-semibold text-on-surface bg-surface-container border border-outline-variant/40 hover:border-primary/50 transition-all whitespace-nowrap cursor-pointer"
                          >
                            <span>Inspect Case Study</span>
                          </button>
                          <span className="text-[12px] uppercase tracking-wider text-on-surface-variant ml-auto hidden sm:inline">
                            {project.domain}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-6 relative bg-gradient-to-tr from-surface-container-lowest via-primary-container/20 to-secondary-container/20 p-5 sm:p-6 flex items-center justify-center overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        aria-label={`Open ${project.shortTitle} showcase`}
                        className="relative w-full h-[300px] lg:h-full min-h-[280px] rounded-lg overflow-hidden shadow-2xl bg-surface-container cursor-pointer block"
                      >
                        <ProjectImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackLabel={project.shortTitle}
                          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute bottom-4 left-4 p-2.5 pr-4 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant/40 shadow-lg flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed">
                            <span className="material-symbols-outlined text-[18px]">
                              shopping_bag
                            </span>
                          </div>
                          <div className="text-left">
                            <div className="text-[11px] text-on-surface-variant uppercase tracking-wider">
                              {project.subtitle}
                            </div>
                            <div className="text-[13px] font-semibold text-on-surface">
                              {project.domain}
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                className="md:col-span-6 group rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/40 shadow-sm hover:border-primary/50 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-primary mb-2">
                    {project.tags.join(' · ')}
                  </p>
                  <h3 className="font-display text-[24px] leading-snug font-bold text-on-surface tracking-tight">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="text-left hover:text-primary transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="text-[15px] text-on-surface-variant mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="px-6 flex-1">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Inspect ${project.shortTitle} details`}
                    className="relative w-full h-56 rounded-lg overflow-hidden bg-surface-container shadow-inner block cursor-pointer"
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackLabel={project.shortTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant/40 px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-secondary text-[16px]">
                        {project.id === 'aetrex-uae' ? 'verified' : 'storefront'}
                      </span>
                      <span className="text-[13px] font-semibold text-on-surface">
                        {project.domain}
                      </span>
                    </div>
                  </button>
                </div>

                <div className="p-6 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="text-[13px] font-medium text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                  >
                    {project.subtitle} · View Audit
                  </button>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary hover:text-primary-fixed transition-colors whitespace-nowrap"
                  >
                    <span>View Live Store</span>
                    <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Client Impact & Performance Banner */}
      <section className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-12">
        <div className="rounded-xl bg-surface-container border border-outline-variant/40 text-on-surface p-6 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="w-96 h-96 rounded-full bg-primary-container/40 blur-[100px] absolute -right-20 -bottom-20 pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-secondary-fixed mb-2">
                <span className="material-symbols-outlined text-[16px]">insights</span>
                <span>Proven Performance</span>
              </div>
              <h2 className="font-display text-[28px] sm:text-[36px] leading-[1.15] font-bold text-on-surface tracking-tight">
                Design Built for Growth, Not Just Dribbble Likes
              </h2>
              <p className="text-[15px] text-on-surface-variant mt-2 leading-relaxed">
                Every storefront is backed by quantitative behavioral metrics, usability testing, and direct alignment with key revenue conversion indicators.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:w-auto">
              <div className="flex flex-col">
                <span className="font-display text-[36px] sm:text-[42px] font-bold leading-none text-secondary-fixed tabular-nums">
                  3+
                </span>
                <span className="text-[11px] uppercase tracking-wider text-on-surface-variant mt-2">
                  Live UAE Flagships
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[36px] sm:text-[42px] font-bold leading-none text-secondary-fixed tabular-nums">
                  100%
                </span>
                <span className="text-[11px] uppercase tracking-wider text-on-surface-variant mt-2">
                  Responsive &amp; Clean Code
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[36px] sm:text-[42px] font-bold leading-none text-secondary-fixed tabular-nums">
                  99.9%
                </span>
                <span className="text-[11px] uppercase tracking-wider text-on-surface-variant mt-2">
                  Store Uptime
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[36px] sm:text-[42px] font-bold leading-none text-secondary-fixed tabular-nums">
                  1-2w
                </span>
                <span className="text-[11px] uppercase tracking-wider text-on-surface-variant mt-2">
                  Average Turnaround
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Project Consultation CTA */}
      <section className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 pb-8">
        <div className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-6 sm:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
              Need Bespoke Execution?
            </span>
            <h3 className="font-display text-[24px] sm:text-[28px] font-bold text-on-surface tracking-tight mt-1">
              Have an e-commerce store idea or need high-converting web development?
            </h3>
            <p className="text-[15px] text-on-surface-variant mt-1.5">
              Let’s discuss your Shopify, WordPress, or custom web development project with EMAN.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact', { scrollToBooking: true })}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full text-[14px] font-bold text-on-primary bg-primary hover:bg-primary-fixed shadow-[0_8px_20px_-4px_rgba(149,211,186,0.3)] transition-all whitespace-nowrap cursor-pointer"
            >
              Book Intro Strategy Call
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full text-[14px] font-semibold text-on-surface bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 transition-all whitespace-nowrap cursor-pointer"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
