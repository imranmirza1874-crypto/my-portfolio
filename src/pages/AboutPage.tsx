import {
  ABOUT_TOOLSTACK,
  CONTACT_INFO,
  KEY_STRENGTHS,
  LANGUAGES,
  PageId,
} from '../data/portfolioData';
import { ProjectImage } from '../components/ProjectImage';

interface AboutPageProps {
  onNavigate: (page: PageId, options?: { scrollToBooking?: boolean }) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex flex-col w-full">
      {/* Hero / Designer Overview Split */}
      <section className="w-full relative overflow-hidden py-12 sm:py-16">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-container/30 blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/2 -right-32 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none -z-10" />

        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary block mb-5">
            About Me
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Story & Philosophy */}
            <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-6">
              <h1 className="font-display text-[40px] sm:text-[52px] leading-[1.08] font-bold text-on-surface tracking-tight mb-3">
                Hi, I'm <span className="text-primary">Eman</span>
              </h1>
              <p className="font-display text-[19px] sm:text-[21px] text-secondary mb-4 font-semibold leading-snug">
                Web Developer (Front-End &amp; Back-End), Graphic Designer &amp; Digital Marketer
              </p>
              <p className="text-[17px] text-on-surface-variant mb-4 leading-relaxed">
                Based in Multan, Pakistan. Passionate about building responsive, user-centric websites, high-converting e-commerce stores, and impactful visual branding that help businesses stand out online.
              </p>
              <p className="text-[15px] text-on-surface-variant mb-8 leading-relaxed">
                <strong className="text-on-surface font-semibold">Career Objective:</strong>{' '}
                To leverage my expertise in front-end &amp; back-end development, AI-powered design workflows, and digital marketing to deliver innovative digital solutions that drive measurable business growth.
              </p>

              {/* 3 Stat Cards */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full mb-8">
                <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/30">
                  <span className="font-display text-[20px] sm:text-[26px] font-bold text-primary block">
                    Full-Stack
                  </span>
                  <span className="text-[12px] text-on-surface-variant mt-1 block">
                    Front &amp; Back-End
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/30">
                  <span className="font-display text-[20px] sm:text-[26px] font-bold text-secondary tabular-nums block">
                    100%
                  </span>
                  <span className="text-[12px] text-on-surface-variant mt-1 block">
                    Client Satisfaction
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/30">
                  <span className="font-display text-[20px] sm:text-[26px] font-bold text-on-surface block">
                    Global
                  </span>
                  <span className="text-[12px] text-on-surface-variant mt-1 block">
                    Multan &amp; Remote
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-bold text-on-primary bg-primary hover:bg-primary-fixed transition-all duration-200 whitespace-nowrap"
                >
                  <span>Chat on WhatsApp</span>
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold text-primary bg-surface-container-low border border-outline-variant/40 hover:bg-surface-container transition-all whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Portrait Visual Frame & Floating Highlights */}
            <div className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
              <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-xl overflow-hidden shadow-xl bg-surface-container-high border border-outline-variant/30">
                <ProjectImage
                  src={CONTACT_INFO.portraitImage}
                  alt="Portrait of Eman, web developer, graphic designer and digital marketer"
                  fallbackLabel="EMAN"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 text-on-surface pointer-events-none">
                  <p className="font-display text-[22px] font-bold">Eman</p>
                  <p className="text-[14px] text-on-surface-variant mt-0.5">
                    Web Developer, Graphic Designer &amp; Digital Marketer
                  </p>
                </div>
              </div>

              {/* Top-Right Floating Location Badge */}
              <div className="hidden sm:flex absolute -top-4 -right-4 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 rounded-full border border-outline-variant/40 shadow-lg items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  location_on
                </span>
                <span className="text-[12px] font-medium text-on-surface whitespace-nowrap">
                  Multan, Pakistan · Remote Worldwide
                </span>
              </div>

              {/* Bottom-Left Floating Velocity Card */}
              <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-lg border border-outline-variant/40 shadow-xl items-center gap-3 max-w-xs">
                <div className="w-11 h-11 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[22px]">bolt</span>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-on-surface">
                    AI-Augmented Velocity
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Google Stitch &amp; Anti-Gravity Design Logic
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Competencies & Toolstack Matrix */}
      <section className="w-full bg-surface-container-low py-14 border-y border-outline-variant/20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-primary block mb-2">
                Skills &amp; Tech Stack
              </span>
              <h2 className="font-display text-[32px] sm:text-[36px] leading-[1.15] font-bold text-on-surface mb-3">
                Core Skills, Tools &amp; Strengths
              </h2>
              <p className="text-[15px] text-on-surface-variant mb-7 leading-relaxed">
                A focused toolkit combining full-stack web development, e-commerce store creation, visual branding, AI workflows, and digital marketing.
              </p>

              {/* Key Strengths (Unboxed typographic list) */}
              <div className="mb-6">
                <h3 className="font-display text-[18px] font-bold text-on-surface mb-2.5">
                  Key Strengths
                </h3>
                <p className="text-[14px] text-on-surface-variant leading-relaxed">
                  {KEY_STRENGTHS.join(' · ')}
                </p>
              </div>

              {/* Languages */}
              <div>
                <h3 className="font-display text-[18px] font-bold text-on-surface mb-2">
                  Languages
                </h3>
                <p className="text-[14px] font-semibold text-primary">
                  {LANGUAGES.join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ABOUT_TOOLSTACK.map((tool) => (
                  <div
                    key={tool.name}
                    className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/30 flex items-center gap-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/40"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {tool.icon}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-on-surface truncate">
                        {tool.name}
                      </p>
                      <p className="text-[12px] text-on-surface-variant truncate">
                        {tool.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Collaboration Card */}
      <section className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 py-12">
        <div className="rounded-xl bg-surface-container p-6 sm:p-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6 border border-outline-variant/30">
          <div className="max-w-xl">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary block mb-1.5">
              Have a project or store to build? Let's connect.
            </span>
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-on-surface mb-2">
              Let's create your next digital flagship.
            </h2>
            <p className="text-[15px] text-on-surface-variant mb-3 leading-relaxed">
              Available for custom Shopify store setups, responsive web development, WordPress builds, graphic design, and digital marketing.
            </p>
            <p className="text-[14px] text-on-surface-variant flex items-center justify-center md:justify-start gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-primary">
                location_on
              </span>
              <span>Multan, Pakistan</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-bold text-on-primary bg-primary hover:bg-primary-fixed transition-all whitespace-nowrap tabular-nums"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact', { scrollToBooking: true })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold text-on-surface bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high transition-all whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">
                calendar_month
              </span>
              <span>Book a Call</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
