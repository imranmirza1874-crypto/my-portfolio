import { useState } from 'react';

interface ProjectImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

export function ProjectImage({
  src,
  alt,
  fallbackLabel = 'EMAN',
  className = 'w-full h-full object-cover',
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-surface-container via-surface-container-low to-primary-container/50 text-on-surface p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-primary text-[36px] mb-2">
          storefront
        </span>
        <span className="font-display text-lg font-bold tracking-tight text-on-surface">
          {fallbackLabel}
        </span>
        <span className="text-xs text-on-surface-variant mt-1 max-w-[22ch] truncate">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
