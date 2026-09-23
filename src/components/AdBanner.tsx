import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdBannerProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  responsive?: boolean;
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slot,
  format = 'auto',
  responsive = true,
  className = '',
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
      className={`w-full overflow-hidden text-center my-4 py-2 flex flex-col items-center justify-center ${className}`}
    >
      <div className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold mb-1">
        Advertisement
      </div>
      <div className="w-full flex justify-center min-h-[90px] bg-slate-50/50 rounded-xl border border-dashed border-slate-200/80 items-center">
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', minHeight: '90px' }}
          data-ad-client="ca-pub-3309346844220585"
          data-ad-slot={slot || undefined}
          data-ad-format={format}
          data-full-width-responsive={responsive ? 'true' : 'false'}
        />
      </div>
    </div>
  );
};
