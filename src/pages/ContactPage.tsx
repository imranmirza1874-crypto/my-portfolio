import { FormEvent, useEffect, useState } from 'react';
import {
  CONTACT_FAQS,
  CONTACT_INFO,
  DISCOVERY_DATES,
  DISCOVERY_TIMES,
} from '../data/portfolioData';

interface ContactPageProps {
  prefillCategory?: string;
  prefillBudget?: string;
  scrollToBooking?: boolean;
}

interface SubmittedInquiry {
  id: string;
  name: string;
  email: string;
  categories: string[];
  budget: string;
  details: string;
  callSlot?: string;
  submittedAt: string;
}

const PROJECT_CATEGORIES = [
  'Shopify Store',
  'WordPress Website',
  'Custom Front-End',
  'Graphic Design & Canva',
  'Meta Ads Campaign',
];

const BUDGET_SCOPES = [
  { label: '$800 – $1,500', sub: 'Starter Store' },
  { label: '$1,500 – $3,000', sub: 'Full Store & CMS' },
  { label: '$3,000+', sub: 'Custom Web / AI Solution' },
];

const STORAGE_KEY = 'eman_portfolio_inquiries_v1';

export function ContactPage({
  prefillCategory,
  prefillBudget,
  scrollToBooking,
}: ContactPageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedDateIdx, setSelectedDateIdx] = useState(1);
  const [selectedTime, setSelectedTime] = useState(DISCOVERY_TIMES[1]);
  const [bookedSlotMessage, setBookedSlotMessage] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Shopify Store']);
  const [selectedBudget, setSelectedBudget] = useState('$1,500 – $3,000');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<SubmittedInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (prefillCategory && PROJECT_CATEGORIES.includes(prefillCategory)) {
      setSelectedCategories([prefillCategory]);
    }
    if (prefillBudget && BUDGET_SCOPES.some((b) => b.label === prefillBudget)) {
      setSelectedBudget(prefillBudget);
    }
  }, [prefillCategory, prefillBudget]);

  useEffect(() => {
    if (scrollToBooking) {
      const el = document.getElementById('discovery-call-card');
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      }
    }
  }, [scrollToBooking]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.length > 1 ? prev.filter((c) => c !== category) : prev;
      }
      return [...prev, category];
    });
  };

  const handleConfirmSlot = () => {
    const chosenDate = DISCOVERY_DATES[selectedDateIdx];
    const slotLabel = `${chosenDate.full} at ${selectedTime}`;
    setBookedSlotMessage(slotLabel);
    setDetails((prev) => {
      if (prev.includes('Preferred discovery call:')) return prev;
      return `${prev ? `${prev}\n` : ''}Preferred discovery call: ${slotLabel}`;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setFormError('Please enter both your name and work email.');
      return;
    }

    setFormError(null);
    const chosenDate = DISCOVERY_DATES[selectedDateIdx];
    const newInquiry: SubmittedInquiry = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      categories: selectedCategories,
      budget: selectedBudget,
      details: details.trim(),
      callSlot: bookedSlotMessage || `${chosenDate.full} at ${selectedTime}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newInquiry, ...recentInquiries].slice(0, 3);
    setRecentInquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setToastMessage(
      `Thank you, ${trimmedName}! Your project inquiry has been logged. Eman will respond within 24 hours.`
    );
    setName('');
    setEmail('');
    setDetails('');
    setTimeout(() => setToastMessage(null), 6000);
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Subtle Ambient Glow Rings */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[440px] bg-gradient-to-tr from-primary-container via-secondary-container/30 to-transparent opacity-30 blur-3xl rounded-full" />
      <div className="pointer-events-none absolute top-96 -right-40 w-96 h-96 bg-secondary-container/15 blur-3xl rounded-full" />

      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 relative z-10">
        {/* Header Intro */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
            Let's Build Something Extraordinary
          </span>
          <h1 className="font-display text-[36px] sm:text-[44px] leading-[1.1] font-bold text-on-surface tracking-tight mb-3 [text-wrap:balance]">
            Let's Build Your Dream <span className="text-primary">Website &amp; Store.</span>
          </h1>
          <p className="text-[17px] text-on-surface-variant max-w-2xl leading-relaxed">
            Looking for a high-converting Shopify store, WordPress website, or custom front-end development? Let's discuss your project.
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 px-5 py-2 rounded-full bg-surface-container-low border border-outline-variant/40 text-[13px]">
            <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
            <span className="font-medium text-on-surface">
              Guaranteed reply within 24 hours
            </span>
            <span className="text-outline" aria-hidden="true">·</span>
            <span className="text-on-surface-variant tabular-nums">Avg. response 2.4 hrs</span>
          </div>
        </div>

        {/* Two-Column Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Info & Discovery Calendar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Direct Inquiries Card */}
            <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-on-surface-variant">
                  Direct Inquiries
                </span>
                <span className="text-[12px] font-semibold text-primary">Available Now</span>
              </div>

              {/* Email Copy Row */}
              <div className="flex items-center justify-between gap-2 p-3.5 rounded-lg bg-surface-container border border-outline-variant/20">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">
                      alternate_email
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-[14px] text-on-surface font-semibold truncate hover:text-primary transition-colors"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    <span className="text-[12px] text-on-surface-variant">
                      General &amp; Client Inquiries
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-medium bg-surface-container-high text-on-surface border border-outline-variant/30 hover:text-primary transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {copiedEmail ? 'check' : 'content_copy'}
                  </span>
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* WhatsApp Row */}
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-lg bg-surface-container border border-outline-variant/20 hover:bg-surface-container-high transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[14px] text-on-surface font-semibold group-hover:text-primary transition-colors tabular-nums">
                      {CONTACT_INFO.phoneDisplay}
                    </span>
                    <span className="text-[12px] text-on-surface-variant">
                      WhatsApp &amp; Direct Call
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </a>

              {/* Location & Availability */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-lg bg-surface-container border border-outline-variant/20 flex flex-col gap-1">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    location_on
                  </span>
                  <span className="text-[14px] text-on-surface font-semibold">
                    Multan, Pakistan
                  </span>
                  <span className="text-[12px] text-on-surface-variant">Remote &amp; Global</span>
                </div>
                <div className="p-3.5 rounded-lg bg-surface-container border border-outline-variant/20 flex flex-col gap-1">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    event_available
                  </span>
                  <span className="text-[14px] text-on-surface font-semibold">Availability</span>
                  <span className="text-[12px] text-on-surface-variant">
                    Open for Freelance
                  </span>
                </div>
              </div>
            </div>

            {/* Book a Discovery Call Box */}
            <div
              id="discovery-call-card"
              className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Direct Calendar
                  </span>
                  <h2 className="font-display text-[20px] font-bold text-on-surface">
                    Book a Discovery Call
                  </h2>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[20px]">video_call</span>
                </div>
              </div>

              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                A 30-minute high-level sync to review scope, store architecture goals, and delivery schedules.
              </p>

              {/* Date & Time Picker */}
              <div className="p-4 rounded-lg bg-surface-container border border-outline-variant/20 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] text-on-surface font-semibold">
                    Upcoming Availability
                  </span>
                  <span className="text-[11px] font-semibold text-primary uppercase tracking-wider tabular-nums">
                    3 Slots Today
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 text-center">
                  {DISCOVERY_DATES.map((item, idx) => {
                    const isSelected = selectedDateIdx === idx;
                    return (
                      <button
                        key={item.date}
                        type="button"
                        onClick={() => setSelectedDateIdx(idx)}
                        className={`p-2 rounded-lg transition-all flex flex-col items-center cursor-pointer ${
                          isSelected
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'bg-surface-container-high text-on-surface hover:bg-surface-bright'
                        }`}
                      >
                        <span
                          className={`text-[10px] font-medium ${
                            isSelected ? 'text-on-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          {item.day}
                        </span>
                        <span className="text-[14px] font-bold tabular-nums mt-0.5">
                          {item.date}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  {DISCOVERY_TIMES.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-1 rounded-full text-center text-[12px] font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-primary text-on-primary font-bold shadow-sm'
                            : 'bg-surface-container-high text-on-surface hover:bg-primary-container hover:text-primary'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmSlot}
                className="w-full py-2.5 px-4 rounded-full bg-primary-container hover:bg-primary hover:text-on-primary transition-all duration-200 text-center text-[13px] font-bold text-primary-fixed flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Reserve Selected Time Slot</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>

              {bookedSlotMessage && (
                <div className="p-3 rounded-lg bg-primary-container/60 border border-primary/40 text-[13px] text-primary-fixed flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5">
                    event_available
                  </span>
                  <span>
                    Slot selected: <strong>{bookedSlotMessage}</strong> — added to your project brief on the right.
                  </span>
                </div>
              )}
            </div>

            {/* Designer Credential Card */}
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-display font-bold text-[18px] shrink-0 shadow-sm">
                EM
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[15px] text-on-surface font-bold">EMAN</span>
                <span className="text-[13px] text-on-surface-variant">
                  Web Developer (Front-End &amp; Back-End), Graphic Designer &amp; Digital Marketer
                </span>
              </div>
              <div className="ml-auto text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px]">verified_user</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-6 sm:p-10">
              <div className="mb-7">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                  Step 1 of 1
                </span>
                <h2 className="font-display text-[26px] sm:text-[28px] font-bold text-on-surface mt-1">
                  Project Specification
                </h2>
                <p className="text-[15px] text-on-surface-variant mt-1.5 leading-relaxed">
                  Tell us about your organization and digital vision. We will review and provide a feasibility breakdown within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                {/* Name & Email Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="clientName"
                      className="text-[13px] text-on-surface font-semibold flex items-center gap-1"
                    >
                      Your Name <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="clientName"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tariq Al-Hashimi"
                        className="w-full px-4 py-2.5 pr-10 rounded-full bg-surface-container border border-outline-variant/35 text-on-surface placeholder:text-outline text-[15px] outline-none focus:bg-surface-container-high focus:ring-2 focus:ring-primary transition-all"
                      />
                      <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                        person
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="clientEmail"
                      className="text-[13px] text-on-surface font-semibold flex items-center gap-1"
                    >
                      Work Email <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="clientEmail"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. tariq@brand.ae"
                        className="w-full px-4 py-2.5 pr-10 rounded-full bg-surface-container border border-outline-variant/35 text-on-surface placeholder:text-outline text-[15px] outline-none focus:bg-surface-container-high focus:ring-2 focus:ring-primary transition-all"
                      />
                      <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                        mail
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Category Multi-Select */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-on-surface font-semibold">
                      Project Category <span className="text-primary">*</span>
                    </span>
                    <span className="text-[12px] text-on-surface-variant">
                      Select one or multiple
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_CATEGORIES.map((category) => {
                      const isActive = selectedCategories.includes(category);
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => toggleCategory(category)}
                          className={`px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                            isActive
                              ? 'bg-primary text-on-primary font-bold shadow-sm'
                              : 'bg-surface-container text-on-surface border border-outline-variant/30 hover:bg-surface-container-high'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Estimated Investment Scope */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] text-on-surface font-semibold">
                    Estimated Investment Scope
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {BUDGET_SCOPES.map((scope) => {
                      const isSelected = selectedBudget === scope.label;
                      return (
                        <button
                          key={scope.label}
                          type="button"
                          onClick={() => setSelectedBudget(scope.label)}
                          className={`p-3.5 rounded-lg transition-all flex flex-col items-center justify-center text-center cursor-pointer ${
                            isSelected
                              ? 'bg-primary text-on-primary shadow-sm'
                              : 'bg-surface-container border border-outline-variant/30 hover:bg-surface-container-high text-on-surface'
                          }`}
                        >
                          <span className="font-display text-[16px] font-bold tabular-nums">
                            {scope.label}
                          </span>
                          <span
                            className={`text-[11px] mt-0.5 ${
                              isSelected ? 'text-on-primary/85' : 'text-on-surface-variant'
                            }`}
                          >
                            {scope.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Vision Textarea */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="projectDetails"
                      className="text-[13px] text-on-surface font-semibold"
                    >
                      Project Vision &amp; Objectives
                    </label>
                    <span className="text-[12px] text-outline">Optional brief</span>
                  </div>
                  <textarea
                    id="projectDetails"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share key requirements, store platform goals, target launch date, and any links to existing assets..."
                    className="w-full p-4 rounded-lg bg-surface-container border border-outline-variant/35 text-on-surface placeholder:text-outline text-[15px] outline-none focus:bg-surface-container-high focus:ring-2 focus:ring-primary transition-all resize-none"
                  />
                </div>

                {formError && (
                  <div className="p-3.5 rounded-lg bg-error-container/50 border border-error/40 text-error text-[14px] flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">error</span>
                    <span>{formError}</span>
                  </div>
                )}

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-1.5 text-on-surface-variant text-[13px]">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      lock
                    </span>
                    <span>100% Confidentiality &amp; Direct Response</span>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[14px] font-bold text-on-primary bg-primary shadow-[0_8px_20px_-4px_rgba(149,211,186,0.3)] hover:bg-secondary transition-all duration-200 whitespace-nowrap cursor-pointer"
                  >
                    <span>Send Project Inquiry</span>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </div>

                {toastMessage && (
                  <div className="p-4 rounded-lg bg-primary-container border border-primary/40 flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                      check_circle
                    </span>
                    <span className="text-[14px] text-on-surface">{toastMessage}</span>
                  </div>
                )}
              </form>
            </div>

            {/* Saved Inquiries Summary (if any submitted in this browser) */}
            {recentInquiries.length > 0 && (
              <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                    Logged Inquiries ({recentInquiries.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setRecentInquiries([]);
                      try {
                        localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // ignore
                      }
                    }}
                    className="text-[12px] text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                  >
                    Clear History
                  </button>
                </div>
                <div className="flex flex-col gap-2.5">
                  {recentInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-3.5 rounded-lg bg-surface-container border border-outline-variant/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]"
                    >
                      <div>
                        <span className="font-semibold text-on-surface">{inq.name}</span>
                        <span className="text-on-surface-variant"> · {inq.categories.join(', ')}</span>
                        {inq.callSlot && (
                          <span className="block text-[12px] text-primary mt-0.5">
                            Call preference: {inq.callSlot}
                          </span>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-semibold text-secondary tabular-nums block">
                          {inq.budget}
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          {inq.submittedAt}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Client Assurance Badges */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[24px]">speed</span>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-bold text-on-surface">
                Fast Turnaround
              </h3>
              <p className="text-[14px] text-on-surface-variant mt-1 leading-relaxed">
                Swift development cycles and responsive delivery with clean code and regular updates.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-secondary shrink-0">
              <span className="material-symbols-outlined text-[24px]">auto_awesome</span>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-bold text-on-surface">
                AI-Powered Workflow Efficiency
              </h3>
              <p className="text-[14px] text-on-surface-variant mt-1 leading-relaxed">
                Leveraging Google Stitch and AI design workflows to build high-performance digital experiences.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[24px]">
                sentiment_very_satisfied
              </span>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-bold text-on-surface">
                100% Client Satisfaction
              </h3>
              <p className="text-[14px] text-on-surface-variant mt-1 leading-relaxed">
                Committed to delivering exceptional results with transparent milestones until launch.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Micro-Module */}
        <div className="mt-12 bg-surface-container-low border border-outline-variant/30 rounded-xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
                Need Clarity?
              </span>
              <h3 className="font-display text-[26px] font-bold text-on-surface mt-1">
                Frequently Asked Questions
              </h3>
            </div>
            <span className="text-[14px] text-on-surface-variant">
              Got a specific requirement? Happy to tailor workflows.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONTACT_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-4 rounded-lg bg-surface-container border border-outline-variant/20 flex flex-col gap-1.5"
              >
                <span className="text-[14px] text-on-surface font-semibold">
                  {faq.question}
                </span>
                <span className="text-[13px] text-on-surface-variant leading-relaxed">
                  {faq.answer}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
