import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdBannerProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
  responsive?: boolean;
  className?: string;
  label?: string;
  minHeight?: string;
  minWidth?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slot,
  format = 'auto',
  responsive = true,
  className = '',
  label = 'Advertisement',
  minHeight = '90px',
  minWidth,
}) => {
  const adRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef<boolean>(false);

  useEffect(() => {
    // Only push if not already pushed for this ins element
    if (!pushedRef.current && adRef.current) {
      try {
        if (typeof window !== 'undefined') {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          pushedRef.current = true;
        }
      } catch (err) {
        // Suppress expected AdSense errors (e.g. ad blockers or duplicate requests)
        console.debug('AdSense push notice:', err);
      }
    }
  }, []);

  return (
    <div
      className={`w-full overflow-hidden text-center my-3 py-1 flex flex-col items-center justify-center ${className}`}
    >
      {label && (
        <div className="text-[10px] uppercase tracking-wider text-slate-400/80 font-bold mb-1">
          {label}
        </div>
      )}
      <div
        className="w-full flex justify-center bg-slate-50/70 rounded-2xl border border-dashed border-slate-200/90 items-center overflow-hidden transition-all hover:border-slate-300"
        style={{ minHeight, minWidth }}
      >
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{
            display: 'block',
            width: minWidth || '100%',
            minHeight,
          }}
          data-ad-client="ca-pub-3309346844220585"
          data-ad-slot={slot || undefined}
          data-ad-format={format}
          data-full-width-responsive={responsive ? 'true' : 'false'}
        />
      </div>
    </div>
  );
};
