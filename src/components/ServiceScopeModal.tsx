import { useEffect } from 'react';
import { ServiceOffering } from '../data/portfolioData';

interface ServiceScopeModalProps {
  service: ServiceOffering | null;
  onClose: () => void;
  onRequestService: (service: ServiceOffering) => void;
}

export function ServiceScopeModal({
  service,
  onClose,
  onRequestService,
}: ServiceScopeModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-container-lowest/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-scope-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-surface-container-low border border-outline-variant/40 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/30 bg-surface-container">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">{service.icon}</span>
            </div>
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary">
              {service.number}. {service.categoryLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/30 flex items-center justify-center text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div>
            <h2
              id="service-scope-title"
              className="font-display text-[24px] font-bold text-on-surface leading-snug"
            >
              {service.title}
            </h2>
            <p className="text-[15px] text-on-surface-variant mt-2 leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-surface-container border border-outline-variant/25">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-primary block mb-2.5">
              Included Deliverables
            </span>
            <ul className="flex flex-col gap-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[14px] text-on-surface">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
            <div className="p-3.5 rounded-lg bg-surface-container border border-outline-variant/25">
              <span className="text-on-surface-variant block">Delivery Cadence</span>
              <span className="font-semibold text-on-surface mt-0.5 block">{service.timeline}</span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-container border border-outline-variant/25">
              <span className="text-on-surface-variant block">Best Fit For</span>
              <span className="font-semibold text-on-surface mt-0.5 block">{service.idealFor}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-[14px] font-medium text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestService(service)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-[14px] font-bold hover:bg-primary-fixed transition-colors cursor-pointer"
            >
              <span>Inquire About This Service</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
