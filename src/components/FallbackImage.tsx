import React, { useEffect, useRef, useState } from 'react';

export interface FallbackImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  containerClassName?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTestId?: string;
}

export const FallbackImage: React.FC<FallbackImageProps> = ({
  src,
  fallbackSrc,
  alt,
  title,
  subtitle,
  icon,
  containerClassName = 'aspect-[16/10] w-full bg-[#142D49] overflow-hidden relative',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTestId = 'image-fallback',
}) => {
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const trimmedPrimary = src?.trim() || '';
  const trimmedFallback = fallbackSrc?.trim() || '';

  let activeSrc: string | null = null;
  if (trimmedPrimary && !failedUrls.includes(trimmedPrimary)) {
    activeSrc = trimmedPrimary;
  } else if (trimmedFallback && !failedUrls.includes(trimmedFallback)) {
    activeSrc = trimmedFallback;
  }

  const markUrlFailed = (url: string) => {
    setFailedUrls((prev) => (prev.includes(url) ? prev : [...prev, url]));
  };

  useEffect(() => {
    const img = imgRef.current;
    if (activeSrc && img && img.complete && img.naturalWidth === 0) {
      markUrlFailed(activeSrc);
    }
  }, [activeSrc]);

  return (
    <div className={`${containerClassName} relative`}>
      {activeSrc ? (
        <img
          ref={imgRef}
          src={activeSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={loading}
          onError={() => markUrlFailed(activeSrc)}
          className={imgClassName}
        />
      ) : (
        <div
          className="w-full h-full bg-gradient-to-br from-[#142D49] via-[#1B3B60] to-[#1D4E83] text-white flex flex-col items-center justify-center p-5 text-center relative select-none"
          data-testid={fallbackTestId}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-15 bg-[radial-gradient(#90CDF4_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
          />
          <div className="relative z-10 flex flex-col items-center max-w-full">
            <div
              aria-hidden="true"
              className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 text-[#90CDF4] flex items-center justify-center mb-3 shadow-xs shrink-0"
            >
              {icon}
            </div>
            <span className="text-sm sm:text-base font-bold text-white leading-snug text-balance break-words">
              {title}
            </span>
            {subtitle && (
              <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#90CDF4] leading-tight">
                {subtitle}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
