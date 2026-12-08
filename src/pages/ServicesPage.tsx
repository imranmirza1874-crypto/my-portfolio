import { useState } from 'react';
import {
  CORE_SERVICES,
  PageId,
  PRICING_TIERS,
  SERVICE_FAQS,
  ServiceOffering,
} from '../data/portfolioData';

interface ServicesPageProps {
  onNavigate: (
    page: PageId,
    options?: {
      scrollToBooking?: boolean;
      prefillCategory?: string;
      prefillBudget?: string;
    }
  ) => void;
  onOpenService: (service: ServiceOffering) => void;
}

const TOOLSTACK_TILES = [
  { icon: 'code', label: 'HTML / CSS' },
  { icon: 'storefront', label: 'Shopify' },
  { icon: 'web', label: 'WordPress' },
  { icon: 'bolt', label: 'Google Stitch' },
  { icon: 'palette', label: 'Canva' },
  { icon: 'campaign', label: 'Meta Ads' },
];

export function ServicesPage({ onNavigate, onOpenService }: ServicesPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Hero & Context Strip */}
      <section className="relative w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
            Areas of Expertise
          </span>
          <h1 className="font-display text-[36px] sm:text-[44px] leading-[1.1] font-bold text-on-surface tracking-tight mb-4 [text-wrap:balance]">
            Web Development, Visual Branding, AI &amp; Meta Ads
          </h1>
          <p className="text-[17px] text-on-surface-variant max-w-2xl leading-relaxed">
            Full-stack web solutions, Canva visual branding, AI prompt engineering, and high-converting Meta Ads tailored for modern businesses.
          </p>

          {/* Trust Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-2 w-full max-w-2xl bg-surface-container-low p-2 rounded-2xl md:rounded-full border border-outline-variant/30">
            <div className="flex items-center justify-center gap-1.5 py-2 px-3">
              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-primary">
                code
              </span>
              <span className="text-[12px] font-medium text-on-surface whitespace-nowrap">
                HTML / CSS / Web
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-2 px-3">
              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-primary">
                palette
              </span>
              <span className="text-[12px] font-medium text-on-surface whitespace-nowrap">
                Canva Branding
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-2 px-3">
              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-primary">
                auto_awesome
              </span>
              <span className="text-[12px] font-medium text-on-surface whitespace-nowrap">
                AI &amp; Prompting
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-2 px-3">
              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-primary">
                campaign
              </span>
              <span className="text-[12px] font-medium text-on-surface whitespace-nowrap">
                Meta Ads
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services 2x2 Grid */}
      <section className="w-full bg-surface-container-low py-14 border-y border-outline-variant/20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[12px] font-semibold text-primary uppercase tracking-widest block mb-1.5">
                Capabilities Matrix
              </span>
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-on-surface">
                Core Service Offerings
              </h2>
            </div>
            <p className="text-[15px] text-on-surface-variant max-w-md">
              Four specialized pillars covering web development, visual branding, AI prompting, and social media advertising.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="group bg-surface-container p-6 sm:p-7 rounded-xl border border-outline-variant/30 hover:border-primary/50 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center text-primary mb-5 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined material-symbols-filled text-[26px]">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-display text-[21px] font-bold text-on-surface mb-2">
                    {service.number}. {service.title}
                  </h3>
                  <p className="text-[15px] text-on-surface-variant mb-5 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="flex flex-col gap-2 mb-6">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[14px] text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[16px] text-primary">
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 mt-auto flex items-center justify-between border-t border-outline-variant/20">
                  <span className="text-[12px] font-medium text-on-surface-variant uppercase tracking-wider">
                    {service.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenService(service)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary group-hover:translate-x-1 transition-transform cursor-pointer"
                  >
                    <span>Learn Scope</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Workflow Spotlight */}
      <section className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
              Tech Stack &amp; Workflow
            </span>
            <h2 className="font-display text-[28px] sm:text-[32px] leading-tight font-bold text-on-surface">
              Focused toolset engineered for clarity and results.
            </h2>
            <p className="text-[15px] text-on-surface-variant leading-relaxed">
              Combining core web development technologies, Canva visual design, AI prompting, and Meta Ads to deliver complete digital solutions.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[19px]">auto_awesome</span>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-bold text-on-surface">
                    AI-Accelerated Web Builds
                  </h3>
                  <p className="text-[14px] text-on-surface-variant mt-0.5">
                    Rapid UI generation and clean front-end delivery using Google Stitch and AI Prompts.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[19px]">ads_click</span>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-bold text-on-surface">
                    Branding &amp; Meta Ads
                  </h3>
                  <p className="text-[14px] text-on-surface-variant mt-0.5">
                    Canva visual assets paired with targeted Facebook &amp; Instagram Meta Ads.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 rounded-xl bg-gradient-to-br from-surface-container via-surface-container-high to-surface-container-highest border border-outline-variant/40 shadow-xl">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-error" />
                  <span className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                  <span className="w-3 h-3 rounded-full bg-[#10b981]" />
                  <span className="text-[12px] font-mono text-on-surface-variant ml-2">
                    EMAN Toolstack
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 text-[12px] font-medium text-primary">
                  <span className="material-symbols-outlined text-[15px]">verified</span>
                  <span>Verified Stack</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                {TOOLSTACK_TILES.map((tool) => (
                  <div
                    key={tool.label}
                    className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 flex flex-col gap-1.5"
                  >
                    <span className="material-symbols-outlined text-primary text-[22px]">
                      {tool.icon}
                    </span>
                    <span className="text-[14px] font-semibold text-on-surface">
                      {tool.label}
                    </span>
                  </div>
                ))}
                <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 flex items-center gap-3 sm:col-span-3">
                  <span className="material-symbols-outlined text-primary text-[22px]">
                    auto_awesome
                  </span>
                  <span className="text-[14px] font-semibold text-on-surface">
                    AI Prompts &amp; Anti-Gravity Design Logic
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact', { scrollToBooking: true })}
                className="w-full p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 hover:border-primary/50 flex items-center justify-between text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-on-surface">
                      Accelerated Turnarounds
                    </div>
                    <div className="text-[13px] text-on-surface-variant">
                      Launch ready-to-sell online stores in days, not months
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary text-[24px] group-hover:translate-x-1 transition-transform">
                  arrow_circle_right
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models & Pricing Tiers */}
      <section className="w-full bg-surface py-12">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[12px] font-semibold text-primary uppercase tracking-widest block mb-1.5">
              Pricing &amp; Retainer Tiers
            </span>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-on-surface mb-2">
              Simple, transparent engagement models
            </h2>
            <p className="text-[15px] text-on-surface-variant">
              No hidden fees or unexpected billable hours. Predictable sprints and packages built for growing brands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`relative p-7 sm:p-8 rounded-xl flex flex-col justify-between transition-all ${
                  tier.featured
                    ? 'bg-gradient-to-b from-surface-container to-surface-container-low shadow-xl ring-2 ring-primary'
                    : 'bg-surface-container border border-outline-variant/30 hover:border-primary/40'
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-on-primary text-[11px] font-bold tracking-wider uppercase shadow-md whitespace-nowrap">
                    Most Requested
                  </div>
                )}

                <div>
                  <span
                    className={`inline-block text-[11px] font-semibold uppercase tracking-wider mb-3 ${
                      tier.featured ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h3 className="font-display text-[21px] font-bold text-on-surface mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-[14px] text-on-surface-variant mb-5 leading-relaxed">
                    {tier.description}
                  </p>

                  <div className="flex items-baseline gap-1.5 mb-6">
                    <span className="font-display text-[30px] sm:text-[34px] leading-tight font-bold text-on-surface tabular-nums">
                      {tier.price}
                    </span>
                    <span className="text-[13px] text-on-surface-variant">{tier.unit}</span>
                  </div>

                  <div className="space-y-2.5 mb-8">
                    {tier.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-[14px] text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                          check_circle
                        </span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      prefillCategory: tier.contactCategory,
                      prefillBudget: tier.contactBudget,
                    })
                  }
                  className={`w-full py-3 rounded-full text-[14px] font-bold text-center transition-all whitespace-nowrap cursor-pointer ${
                    tier.featured
                      ? 'bg-primary text-on-primary hover:bg-secondary shadow-[0_8px_20px_-4px_rgba(149,211,186,0.3)]'
                      : 'bg-surface-container-high hover:bg-surface-container-highest text-on-surface'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion Section */}
      <section className="w-full max-w-[880px] mx-auto px-5 sm:px-8 py-12">
        <div className="text-center mb-8">
          <span className="text-[12px] font-semibold text-primary uppercase tracking-widest block mb-1.5">
            Answers &amp; Clarity
          </span>
          <h2 className="font-display text-[28px] font-bold text-on-surface">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {SERVICE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-surface-container-low rounded-xl border border-outline-variant/30 transition-all overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-on-surface hover:text-primary transition-colors cursor-pointer"
                >
                  <span className="font-display text-[17px] font-semibold">
                    {faq.question}
                  </span>
                  <span
                    className={`material-symbols-outlined transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-on-surface-variant text-[15px] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
