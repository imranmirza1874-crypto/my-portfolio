import { CONTACT_INFO, PageId } from '../data/portfolioData';
import { EmanLogoMark } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId, options?: { scrollToBooking?: boolean }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/25 mt-12">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-12 pb-8">
        {/* Collaboration CTA Banner */}
        <div className="mb-12 p-6 sm:p-10 rounded-xl bg-gradient-to-br from-surface-container-low via-surface-container to-primary-container/40 border border-outline-variant/30 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.4)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <span className="inline-block text-[12px] font-semibold uppercase tracking-widest text-primary mb-2">
              Collaboration Open
            </span>
            <h3 className="font-display text-[24px] sm:text-[28px] leading-tight font-semibold text-on-surface">
              Ready to build your dream online store or website?
            </h3>
            <p className="text-[15px] sm:text-[16px] text-on-surface-variant mt-2">
              Specialized in high-converting Shopify stores, custom WordPress, and AI-accelerated front-end development.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact', { scrollToBooking: true })}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-[14px] font-bold text-on-primary bg-primary shadow-[0_8px_20px_-4px_rgba(149,211,186,0.3)] hover:bg-primary-fixed transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              Let's Work Together
            </button>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8">
          <div className="md:col-span-6 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <EmanLogoMark />
              <span className="font-display text-[20px] text-on-surface tracking-tight font-bold">
                EMAN
              </span>
            </div>
            <p className="text-[15px] text-on-surface-variant max-w-sm leading-relaxed">
              Eman — Web Developer (Front-End &amp; Back-End), Graphic Designer &amp; Digital Marketer based in Multan, Pakistan.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                aria-label="Chat on WhatsApp"
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-primary-fixed transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
              </a>
              <a
                aria-label="Email Eman"
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-primary-fixed transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">mail</span>
              </a>
              <button
                type="button"
                aria-label="View Portfolio"
                onClick={() => onNavigate('portfolio')}
                className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-primary-fixed transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">storefront</span>
              </button>
              <button
                type="button"
                aria-label="View Services"
                onClick={() => onNavigate('services')}
                className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-primary-fixed transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">code</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-on-surface">
              Navigation
            </span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2 text-[14px]">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="text-left text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-left text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Portfolio / Work
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="text-left text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Design Services
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about-me')}
                className="text-left text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                About Me
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-left text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-on-surface">
              Direct Inquiries
            </span>
            <div className="flex flex-col gap-2.5 text-[14px] text-on-surface-variant">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-primary">mail</span>
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors tabular-nums"
              >
                <span className="material-symbols-outlined text-[16px] text-primary">call</span>
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary">location_on</span>
                <span>{CONTACT_INFO.locationExtended}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-5 border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-on-surface-variant">
          <p>© 2026 Eman. All rights reserved.</p>
          <p>Engineered with precision &amp; digital craft.</p>
        </div>
      </div>
    </footer>
  );
}
