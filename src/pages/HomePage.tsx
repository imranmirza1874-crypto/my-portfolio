import { useState } from 'react';
import {
  CORE_SERVICES,
  PageId,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  ServiceOffering,
} from '../data/portfolioData';
import { ProjectImage } from '../components/ProjectImage';

interface HomePageProps {
  onNavigate: (
    page: PageId,
    options?: { scrollToBooking?: boolean; prefillCategory?: string }
  ) => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenService: (service: ServiceOffering) => void;
}

const HOME_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'shopify', label: 'Shopify' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'frontend', label: 'Custom UI' },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: 'biotech',
    title: 'Discover & Research',
    description:
      'Stakeholder alignment interviews, competitive benchmarking, analytics forensics, and target persona synthesis.',
  },
  {
    step: '02',
    icon: 'account_tree',
    title: 'Architecture & Wireframe',
    description:
      'Low-fidelity user flows, site architecture mapping, and rapid structural stress-testing to validate ergonomics.',
  },
  {
    step: '03',
    icon: 'palette',
    title: 'High-Fidelity UI/UX',
    description:
      'Pixel-perfect layout execution, bespoke visual hierarchy, dynamic interaction modeling, and responsive viewports.',
  },
  {
    step: '04',
    icon: 'rocket',
    title: 'Systems & Handoff',
    description:
      'Exhaustive design tokens, interactive developer documentation, code inspection specs, and QA launch support.',
  },
];

const TECH_LOGOS = [
  { icon: 'code', label: 'HTML / CSS' },
  { icon: 'shopping_cart', label: 'Shopify' },
  { icon: 'language', label: 'WordPress' },
  { icon: 'auto_awesome', label: 'Google Stitch' },
  { icon: 'palette', label: 'Canva' },
  { icon: 'campaign', label: 'Meta Ads' },
  { icon: 'terminal', label: 'AI Prompts' },
];

export function HomePage({ onNavigate, onOpenProject, onOpenService }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  const faradaProject = PROJECTS[0];

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full -mt-20 pt-32 pb-20 sm:pb-24 overflow-hidden bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface text-on-surface">
        {/* Atmospheric Ambient Glow Spheres */}
        <div className="absolute -top-32 -left-20 w-[520px] h-[520px] bg-primary-container/30 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-[-10%] w-[580px] h-[580px] bg-secondary-container/20 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[420px] h-[320px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Hero Copy & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start gap-5 z-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-primary">
                Graphic Designer · Web Developer &amp; Digital Marketer
              </p>

              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] text-on-surface tracking-tight leading-[1.08] max-w-2xl [text-wrap:balance]">
                <span className="bg-gradient-to-r from-primary-fixed via-secondary to-primary bg-clip-text text-transparent">
                  Graphic Designer
                </span>
                , Web Developer &amp; Digital Marketer
              </h1>

              <p className="text-[17px] sm:text-[18px] leading-[1.6] text-on-surface-variant max-w-xl">
                Crafting high-converting Shopify &amp; WordPress stores, bespoke visual branding, and AI-powered web experiences using Google Stitch, Canva, and Meta Ads.
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-bold text-on-primary bg-primary shadow-[0_8px_20px_-4px_rgba(149,211,186,0.3)] hover:bg-primary-fixed transition-all duration-200 whitespace-nowrap cursor-pointer"
                >
                  <span>View Selected Works</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { scrollToBooking: true })}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold text-on-surface bg-surface-container border border-outline-variant/40 hover:border-primary/50 hover:bg-surface-container-high transition-all duration-200 whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    calendar_month
                  </span>
                  <span>Book Discovery Call</span>
                </button>
              </div>

              {/* Client Trust & Rating Strip */}
              <div className="flex flex-wrap items-center gap-6 pt-3">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-primary-container border border-surface flex items-center justify-center text-[11px] font-bold text-primary-fixed">
                      TA
                    </div>
                    <div className="w-8 h-8 rounded-full bg-secondary-container border border-surface flex items-center justify-center text-[11px] font-bold text-on-secondary-container">
                      AK
                    </div>
                    <div className="w-8 h-8 rounded-full bg-primary border border-surface flex items-center justify-center text-[11px] font-bold text-on-primary">
                      SL
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center text-secondary" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="material-symbols-outlined material-symbols-filled text-[14px]"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="text-[12px] font-medium text-on-surface-variant uppercase tracking-wider tabular-nums">
                      3+ Live UAE Flagships
                    </span>
                  </div>
                </div>

                <div className="h-6 w-px bg-outline-variant/40 hidden sm:block" />

                <div className="flex items-center gap-1.5 text-[13px] font-medium text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    verified
                  </span>
                  <span>100% Client Satisfaction · Fast Turnaround</span>
                </div>
              </div>
            </div>

            {/* Right Hero Interactive Showcase Composition */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <div className="relative w-full aspect-[4/4.4] max-w-md mx-auto">
                {/* Main Ambient Card */}
                <div className="absolute inset-0 rounded-xl bg-surface-container/90 border border-outline-variant/30 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.6)] flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] shrink-0" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] shrink-0" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] shrink-0" />
                      <span className="text-[11px] font-medium text-on-surface-variant ml-1.5 uppercase tracking-wider truncate">
                        E-Commerce Conversions Matrix
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary shrink-0">
                      Production
                    </span>
                  </div>

                  {/* Center Interactive Product Velocity Card */}
                  <div className="my-auto p-4 sm:p-5 rounded-lg bg-surface-container-lowest/90 border border-outline-variant/25 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                          Product Velocity
                        </p>
                        <p className="font-display text-[28px] font-bold text-on-surface tabular-nums">
                          +184.2%
                        </p>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-primary-container/60 flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[22px]">
                          trending_up
                        </span>
                      </div>
                    </div>

                    {/* Sparkline SVG Chart */}
                    <div className="w-full h-24 pt-1">
                      <svg
                        className="w-full h-full overflow-visible"
                        fill="none"
                        viewBox="0 0 280 80"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="heroChartGlow" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#6bd8cb" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#6bd8cb" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,65 C40,55 70,70 100,42 C130,14 160,40 190,22 C220,4 250,25 280,10 L280,80 L0,80 Z"
                          fill="url(#heroChartGlow)"
                        />
                        <path
                          d="M0,65 C40,55 70,70 100,42 C130,14 160,40 190,22 C220,4 250,25 280,10"
                          stroke="#95d3ba"
                          strokeLinecap="round"
                          strokeWidth="3"
                        />
                        <circle cx="190" cy="22" fill="#064e3b" r="5" stroke="#95d3ba" strokeWidth="2" />
                        <circle cx="280" cy="10" fill="#064e3b" r="5" stroke="#95d3ba" strokeWidth="2" />
                      </svg>
                    </div>

                    <div className="flex items-center justify-between text-on-surface-variant text-[11px] font-mono tabular-nums">
                      <span>Sprint 01</span>
                      <span>Sprint 06</span>
                      <span className="text-primary font-semibold">Ship Ready</span>
                    </div>
                  </div>

                  {/* Bottom Metrics Strip */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-lg bg-surface-container-high/65">
                      <span className="text-[11px] text-on-surface-variant uppercase tracking-wider block">
                        Live UAE Stores
                      </span>
                      <p className="font-display text-[17px] text-on-surface font-bold tabular-nums mt-0.5">
                        3+ Flagships
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-container-high/65">
                      <span className="text-[11px] text-on-surface-variant uppercase tracking-wider block">
                        Code &amp; Quality
                      </span>
                      <p className="font-display text-[17px] text-on-surface font-bold tabular-nums mt-0.5">
                        100% Clean Code
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Stat Widget 1 (Top-Right) */}
                <div className="hidden sm:flex absolute -top-5 -right-5 p-4 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface shadow-[0_16px_36px_-8px_rgba(0,0,0,0.45)] flex-col gap-1 w-44">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-on-surface-variant uppercase tracking-wider">
                      Satisfaction
                    </span>
                    <span className="material-symbols-outlined material-symbols-filled text-primary text-[16px]">
                      thumb_up
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-[26px] text-primary font-bold tabular-nums">
                      100%
                    </span>
                    <span className="text-[13px] text-on-surface-variant">rating</span>
                  </div>
                  <div className="w-full bg-surface-container-lowest rounded-full h-1.5 mt-1 overflow-hidden">
                    <div className="bg-secondary h-1.5 rounded-full w-full" />
                  </div>
                </div>

                {/* Floating Stat Widget 2 (Bottom-Left) */}
                <div className="hidden sm:flex absolute -bottom-6 -left-6 p-4 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface shadow-[0_16px_36px_-8px_rgba(0,0,0,0.45)] items-center gap-3 w-52">
                  <div className="w-11 h-11 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed shrink-0">
                    <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
                  </div>
                  <div>
                    <p className="text-[11px] text-on-surface-variant uppercase tracking-wider">
                      Live E-Com
                    </p>
                    <p className="font-display text-[17px] text-on-surface font-bold tabular-nums">
                      3+ Stores
                    </p>
                    <span className="text-[11px] text-secondary font-semibold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px]">check_circle</span>
                      Active in UAE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TECH STACK LOGOS SECTION */}
      <section className="w-full py-10 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <p className="text-center text-[12px] uppercase tracking-[0.14em] text-on-surface-variant font-semibold mb-6">
            Core Tech Stack, Platforms &amp; AI Development Tools
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 items-center justify-items-center">
            {TECH_LOGOS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 font-display text-[16px] font-bold tracking-tight text-on-surface-variant hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px] text-primary">
                  {item.icon}
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED CASE STUDIES / WORK SNAPSHOT */}
      <section className="w-full py-16 bg-surface" id="featured-work">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          {/* Section Header + Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                Featured Case Studies
              </span>
              <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] font-bold text-on-surface tracking-tight">
                Live E-Commerce Projects &amp; Digital Flagships
              </h2>
              <p className="text-[16px] text-on-surface-variant leading-relaxed">
                Production-ready, revenue-generating Shopify and WordPress stores built for premium UAE brands with clean code, lightning speed, and modern conversions.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter featured case studies"
              className="flex flex-wrap items-center gap-1 bg-surface-container p-1 rounded-full border border-outline-variant/25 self-start md:self-auto"
            >
              {HOME_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary-container text-primary-fixed font-bold shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Case Studies Bento Mosaic */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {filteredProjects.map((project, idx) => {
              const isWideRow =
                filteredProjects.length === 1 || (filteredProjects.length === 3 && idx === 2);
              const colSpanClass =
                filteredProjects.length === 3
                  ? idx === 0
                    ? 'md:col-span-7'
                    : idx === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-12 md:flex-row md:items-center'
                  : filteredProjects.length === 2
                  ? 'md:col-span-6'
                  : 'md:col-span-12 md:flex-row md:items-center';

              return (
                <article
                  key={project.id}
                  className={`${colSpanClass} group rounded-xl bg-surface-container-low border border-outline-variant/25 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:border-primary/45 transition-all duration-200 flex flex-col justify-between gap-5`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Inspect ${project.shortTitle} case study`}
                    className={`relative block text-left rounded-lg overflow-hidden bg-surface-container-lowest cursor-pointer ${
                      isWideRow ? 'w-full md:w-1/2 h-72 shrink-0' : 'w-full h-72 sm:h-80'
                    }`}
                  >
                    <ProjectImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackLabel={project.shortTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[12px] font-semibold">
                      <span className="text-primary">{project.primaryLabel}</span>
                      <span className="inline-flex items-center gap-1 text-on-surface">
                        <span className="material-symbols-outlined text-[15px] text-secondary">
                          verified
                        </span>
                        {project.statusBadge}
                      </span>
                    </div>
                  </button>

                  <div
                    className={`flex flex-col gap-3 ${
                      isWideRow ? 'w-full md:w-1/2' : 'w-full'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-[22px] text-on-surface font-bold group-hover:text-primary transition-colors">
                        {project.shortTitle}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface text-[12px] font-medium transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Case Audit
                        </button>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-primary-container text-primary-fixed text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-all whitespace-nowrap"
                        >
                          <span>Visit Store</span>
                          <span className="material-symbols-outlined text-[15px]">
                            arrow_outward
                          </span>
                        </a>
                      </div>
                    </div>

                    <p className="text-[15px] text-on-surface-variant leading-relaxed">
                      {project.description}
                    </p>

                    <div className="pt-1 text-[12px] font-medium uppercase tracking-wider text-outline">
                      {project.tags.join(' · ')}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[14px] font-bold text-primary-fixed bg-primary-container hover:bg-primary hover:text-on-primary shadow-sm transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">storefront</span>
              <span>Explore More Services &amp; Inquiries</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. CORE SERVICES MATRIX */}
      <section className="w-full py-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary block mb-2">
              Areas of Expertise
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.12] font-bold text-on-surface tracking-tight [text-wrap:balance]">
              Services Engineered for Scale &amp; Market Leadership
            </h2>
            <p className="text-[16px] text-on-surface-variant mt-3 leading-relaxed">
              Holistic product execution combining behavioral design, rapid prototyping, and production-ready storefront architectures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="p-6 rounded-xl bg-surface-container border border-outline-variant/25 hover:border-primary/45 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 ${
                      service.accentVariant === 'primary'
                        ? 'bg-primary-container text-primary-fixed'
                        : 'bg-secondary-container/20 text-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[26px]">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-display text-[19px] text-on-surface font-bold mb-2 leading-snug">
                    {service.shortTitle}
                  </h3>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenService(service)}
                  className="inline-flex items-center gap-1.5 text-[14px] text-primary font-bold mt-6 group-hover:translate-x-1 transition-transform self-start cursor-pointer"
                >
                  <span>
                    {service.id === 'digital-marketing' ? 'Explore Scope' : 'Learn More'}
                  </span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 4-STEP STREAMLINED WORKFLOW */}
      <section className="w-full py-16 bg-surface">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary block mb-2">
              Proven Methodology
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.12] font-bold text-on-surface tracking-tight [text-wrap:balance]">
              A Simple Process That Delivers Predictable Results
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary shadow-sm mb-4 relative border border-outline-variant/30">
                  <span className="material-symbols-outlined text-[26px]">{item.icon}</span>
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary-container text-primary-fixed text-[11px] font-bold tabular-nums flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-[19px] text-on-surface font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8">
            <button
              type="button"
              onClick={() => onNavigate('contact', { scrollToBooking: true })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14px] font-bold text-on-primary bg-primary hover:bg-primary-fixed shadow-[0_8px_20px_-4px_rgba(149,211,186,0.3)] transition-all whitespace-nowrap cursor-pointer"
            >
              <span>Start a Sprint Together</span>
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. KEY PERFORMANCE METRICS BANNER */}
      <section className="w-full py-8 bg-surface">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-6 sm:p-10 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary-container/30 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
              <div className="flex flex-col gap-1 p-2">
                <div className="flex items-center justify-center md:justify-start gap-2 text-primary mb-1">
                  <span className="material-symbols-outlined text-[20px]">workspace_premium</span>
                  <span className="text-[12px] uppercase tracking-wider font-semibold">Focus</span>
                </div>
                <p className="font-display text-[32px] sm:text-[38px] leading-tight font-bold text-on-surface">
                  E-Com <span className="text-secondary text-[20px]">&amp; Web</span>
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  Front-End, Shopify &amp; WordPress
                </p>
              </div>

              <div className="flex flex-col gap-1 p-2 md:border-l md:border-outline-variant/20 md:pl-6">
                <div className="flex items-center justify-center md:justify-start gap-2 text-primary mb-1">
                  <span className="material-symbols-outlined text-[20px]">storefront</span>
                  <span className="text-[12px] uppercase tracking-wider font-semibold">
                    Live Flagships
                  </span>
                </div>
                <p className="font-display text-[32px] sm:text-[38px] leading-tight font-bold text-on-surface tabular-nums">
                  3+
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  Active live UAE online stores
                </p>
              </div>

              <div className="flex flex-col gap-1 p-2 md:border-l md:border-outline-variant/20 md:pl-6">
                <div className="flex items-center justify-center md:justify-start gap-2 text-primary mb-1">
                  <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
                  <span className="text-[12px] uppercase tracking-wider font-semibold">
                    Development
                  </span>
                </div>
                <p className="font-display text-[32px] sm:text-[38px] leading-tight font-bold text-on-surface">
                  AI-Fast
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  Rapid turnaround with Google Stitch
                </p>
              </div>

              <div className="flex flex-col gap-1 p-2 md:border-l md:border-outline-variant/20 md:pl-6">
                <div className="flex items-center justify-center md:justify-start gap-2 text-primary mb-1">
                  <span className="material-symbols-outlined text-[20px]">verified</span>
                  <span className="text-[12px] uppercase tracking-wider font-semibold">
                    Satisfaction
                  </span>
                </div>
                <p className="font-display text-[32px] sm:text-[38px] leading-tight font-bold text-on-surface tabular-nums">
                  100%
                </p>
                <p className="text-[13px] text-on-surface-variant">
                  Direct client approval rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LIVE SOCIAL PROOF & TESTIMONIAL SHOWCASE */}
      <section className="w-full py-16 bg-surface-container-low">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                Executive Endorsement
              </span>
              <h2 className="font-display text-[28px] sm:text-[36px] leading-[1.15] font-bold text-on-surface tracking-tight">
                “Eman built and optimized our online storefront with exceptional speed, clean code, and flawless mobile responsiveness.”
              </h2>
              <p className="text-[17px] text-on-surface-variant italic leading-relaxed">
                “The store runs lightning fast and sales conversions have noticeably increased. Communication was seamless from initial layout through deployment on Shopify and WooCommerce. A true professional for e-commerce growth.”
              </p>
              <div className="flex items-center gap-3.5 pt-2">
                <div className="w-12 h-12 rounded-full bg-primary-container ring-2 ring-primary/30 flex items-center justify-center text-primary-fixed font-display font-bold shrink-0">
                  TA
                </div>
                <div>
                  <p className="font-display text-[17px] text-on-surface font-bold">
                    Tariq Al-Hashimi
                  </p>
                  <p className="text-[14px] text-on-surface-variant">
                    E-Commerce Director &amp; Retail Partner (UAE)
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-xl bg-surface-container border border-outline-variant/25 shadow-[0_12px_32px_rgba(0,0,0,0.3)] flex flex-col gap-5">
                <div className="flex items-center justify-between text-[12px] uppercase tracking-wider">
                  <span className="text-outline font-semibold">Verified Growth Impact</span>
                  <span className="text-primary font-bold">Audited</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[14px] text-on-surface font-semibold">
                        Mobile Page Speed Score
                      </span>
                      <span className="font-display text-[17px] text-primary font-bold tabular-nums">
                        99/100
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-lowest rounded-full h-2">
                      <div className="bg-secondary h-2 rounded-full w-[99%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[14px] text-on-surface font-semibold">
                        Checkout Conversion Rate
                      </span>
                      <span className="font-display text-[17px] text-primary font-bold tabular-nums">
                        +38% Increase
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-lowest rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full w-[85%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[14px] text-on-surface font-semibold">
                        Project Turnaround
                      </span>
                      <span className="font-display text-[17px] text-primary font-bold tabular-nums">
                        10 Days Delivery
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-lowest rounded-full h-2">
                      <div className="bg-secondary-container h-2 rounded-full w-[94%]" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                  <span className="text-[13px] text-on-surface-variant">
                    Read complete verified case audit
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(faradaProject)}
                    className="text-primary text-[14px] font-bold inline-flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>Read Study</span>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
