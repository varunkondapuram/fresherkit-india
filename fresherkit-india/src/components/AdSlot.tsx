import { useEffect, useRef } from 'react';

interface AdSlotProps {
  slotId: string;
  format?: 'auto' | 'horizontal' | 'vertical' | 'rectangle' | 'fluid';
  className?: string;
  'data-ad-client'?: string;
  'data-ad-slot'?: string;
}

const AD_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT || 'ca-pub-XXXXXXXXXXXXXXXX';

export function AdSlot({
  slotId,
  format = 'auto',
  className = '',
  'data-ad-client': adClientProp,
  'data-ad-slot': adSlotProp,
}: AdSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const adClient = adClientProp || AD_CLIENT;
  const adSlot = adSlotProp || slotId;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Load AdSense script once
    if (!document.getElementById('adsense-script')) {
      const script = document.createElement('script');
      script.id = 'adsense-script';
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    }

    // Clear previous ad if any
    container.innerHTML = '';

    // Create ad element
    const adElement = document.createElement('ins');
    adElement.className = `adsbygoogle ${format}`;
    adElement.style.display = 'block';
    adElement.dataset.adClient = adClient;
    adElement.dataset.adSlot = adSlot;
    adElement.dataset.adFormat = format;
    adElement.dataset.fullWidthResponsive = 'true';

    container.appendChild(adElement);

    // Push to adsbygoogle queue
    try {
      (window as any).adsbygoogle = (window as any).adsbygoogle || [];
      (window as any).adsbygoogle.push({});
    } catch (e) {
      console.warn('AdSense not loaded yet', e);
    }

    return () => {
      container.innerHTML = '';
    };
  }, [slotId, format, adClient, adSlot]);

  if (import.meta.env.DEV) {
    return (
      <div
        ref={containerRef}
        className={`border-2 border-dashed border-blue-300 dark:border-blue-700 rounded-lg p-4 min-h-[90px] flex items-center justify-center ${className}`}
        role="region"
        aria-label="Advertisement placeholder (development)"
      >
        <div className="text-center text-sm text-navy-500 dark:text-navy-400">
          <p className="font-medium">Ad Slot: {slotId}</p>
          <p className="text-xs mt-1">Format: {format}</p>
          <p className="text-xs opacity-60">AdSense ads render in production only</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={className}
      role="region"
      aria-label="Advertisement"
    />
  );
}

// Predefined ad slots for different placements
export const AD_SLOTS = {
  // Homepage
  HOME_TOP: 'home-top',
  HOME_MIDDLE: 'home-middle',
  HOME_BOTTOM: 'home-bottom',

  // Calculator pages
  CALCULATOR_TOP: 'calculator-top',
  CALCULATOR_BOTTOM: 'calculator-bottom',
  CALCULATOR_SIDEBAR: 'calculator-sidebar',

  // Career pages
  CAREER_TOP: 'career-top',
  CAREER_BOTTOM: 'career-bottom',

  // Practice pages
  PRACTICE_TOP: 'practice-top',
  PRACTICE_BOTTOM: 'practice-bottom',

  // Article/Legal pages
  CONTENT_TOP: 'content-top',
  CONTENT_BOTTOM: 'content-bottom',
} as const;

export function AdSlotTop() {
  return <AdSlot slotId={AD_SLOTS.CALCULATOR_TOP} format="horizontal" className="my-6" />;
}

export function AdSlotBottom() {
  return <AdSlot slotId={AD_SLOTS.CALCULATOR_BOTTOM} format="horizontal" className="my-6" />;
}

export function AdSlotSidebar() {
  return <AdSlot slotId={AD_SLOTS.CALCULATOR_SIDEBAR} format="vertical" className="mb-6" />;
}

export function AdSlotHomeTop() {
  return <AdSlot slotId={AD_SLOTS.HOME_TOP} format="horizontal" className="my-8" />;
}

export function AdSlotHomeMiddle() {
  return <AdSlot slotId={AD_SLOTS.HOME_MIDDLE} format="horizontal" className="my-8" />;
}

export function AdSlotHomeBottom() {
  return <AdSlot slotId={AD_SLOTS.HOME_BOTTOM} format="horizontal" className="my-8" />;
}

export function AdSlotContentTop() {
  return <AdSlot slotId={AD_SLOTS.CONTENT_TOP} format="horizontal" className="my-6" />;
}

export function AdSlotContentBottom() {
  return <AdSlot slotId={AD_SLOTS.CONTENT_BOTTOM} format="horizontal" className="my-6" />;
}
