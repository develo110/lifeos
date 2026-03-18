'use client';

import Image from 'next/image';
import { HeroProps } from '@/types';
import { SECTION_IDS, CONVERSION_EVENTS } from '@/lib/constants';

/**
 * Hero Section Component
 * Displays headline, subheading, CTA button, and background image
 * Responsive design for mobile and desktop
 * Requirements: 1.1, 1.2, 1.3, 1.4
 */

export function Hero({ data, isVisible, onConversion }: HeroProps) {
  const handleCTAClick = () => {
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.HERO,
        timestamp: new Date(),
        metadata: { ctaText: data.ctaText },
      });
    }

    // Navigate to Contact section
    const contactElement = document.getElementById(SECTION_IDS.CONTACT);
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id={SECTION_IDS.HERO}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={data.backgroundImage.url}
          alt={data.backgroundImage.alt}
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover"
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
          {data.headline}
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl lg:text-2xl text-gray-100 mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
          {data.subheading}
        </p>

        {/* CTA Button */}
        <button
          onClick={handleCTAClick}
          className="inline-block px-8 sm:px-10 py-3 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 text-base sm:text-lg min-h-[44px] min-w-[44px]"
          aria-label={data.ctaText}
        >
          {data.ctaText}
        </button>
      </div>

      {/* Scroll indicator (optional) */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
