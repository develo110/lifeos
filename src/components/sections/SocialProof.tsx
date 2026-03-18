'use client';

import Image from 'next/image';
import { SocialProofProps } from '@/types';
import { SECTION_IDS, CONVERSION_EVENTS } from '@/lib/constants';

/**
 * Social Proof Section Component
 * Displays client logos, statistics, and social media links
 * Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7
 */

export function SocialProof({ data, isVisible, onConversion }: SocialProofProps) {
  const handleSocialMediaClick = (platform: string, url: string) => {
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.SOCIAL_PROOF,
        timestamp: new Date(),
        metadata: { platform, url },
      });
    }

    // Open social media link in new tab
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id={SECTION_IDS.SOCIAL_PROOF}
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Join the growing number of successful businesses that trust us with their digital presence
          </p>
        </div>

        {/* Client Logos Section */}
        {data.clientLogos && data.clientLogos.length > 0 && (
          <div className="mb-16 sm:mb-20">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 text-center mb-8">
              Proud to Work With
            </h3>
            <ClientLogos logos={data.clientLogos} />
          </div>
        )}

        {/* Statistics Section */}
        {data.statistics && data.statistics.length > 0 && (
          <div className="mb-16 sm:mb-20">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 text-center mb-8">
              Results That Speak for Themselves
            </h3>
            <Statistics stats={data.statistics} />
          </div>
        )}

        {/* Social Media Links Section */}
        {data.socialMediaLinks && data.socialMediaLinks.length > 0 && (
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 text-center mb-8">
              Connect With Us
            </h3>
            <SocialMediaLinks 
              links={data.socialMediaLinks} 
              onLinkClick={handleSocialMediaClick}
            />
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Client Logos Component
 * Displays client logos in a responsive grid/carousel
 * Requirements: 7.1, 7.2
 */
interface ClientLogosProps {
  logos: Array<{
    url: string;
    alt: string;
    width: number;
    height: number;
  }>;
}

function ClientLogos({ logos }: ClientLogosProps) {
  return (
    <div className="overflow-hidden">
      {/* Desktop Grid Layout */}
      <div className="hidden md:grid grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 items-center justify-items-center">
        {logos.map((logo, index) => (
          <div
            key={index}
            className="group relative w-full max-w-[120px] h-16 flex items-center justify-center"
          >
            <Image
              src={logo.url}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300 group-hover:scale-110"
            />
          </div>
        ))}
      </div>

      {/* Mobile Carousel Layout */}
      <div className="md:hidden">
        <div className="flex space-x-8 animate-scroll">
          {/* First set of logos */}
          {logos.map((logo, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 w-24 h-16 flex items-center justify-center"
            >
              <Image
                src={logo.url}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="max-w-full max-h-full object-contain filter grayscale"
              />
            </div>
          ))}
          {/* Duplicate set for seamless scrolling */}
          {logos.map((logo, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 w-24 h-16 flex items-center justify-center"
            >
              <Image
                src={logo.url}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="max-w-full max-h-full object-contain filter grayscale"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
/**
 * Statistics Component
 * Displays key statistics with large, prominent numbers
 * Requirements: 7.3, 7.4, 7.5
 */
interface StatisticsProps {
  stats: Array<{
    number: string;
    label: string;
    description?: string;
  }>;
}

function Statistics({ stats }: StatisticsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="text-center group"
        >
          {/* Large Number */}
          <div className="mb-2">
            <span className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
              {stat.number}
            </span>
          </div>
          
          {/* Label */}
          <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            {stat.label}
          </h4>
          
          {/* Description */}
          {stat.description && (
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {stat.description}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
/**
 * Social Media Links Component
 * Displays social media links with follower counts
 * Requirements: 7.6, 7.7
 */
interface SocialMediaLinksProps {
  links: Array<{
    platform: string;
    url: string;
    followerCount?: number;
  }>;
  onLinkClick: (platform: string, url: string) => void;
}

function SocialMediaLinks({ links, onLinkClick }: SocialMediaLinksProps) {
  const getSocialIcon = (platform: string) => {
    const iconClass = "w-6 h-6 fill-current";
    
    switch (platform.toLowerCase()) {
      case 'linkedin':
        return (
          <svg className={iconClass} viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        );
      case 'twitter':
      case 'x':
        return (
          <svg className={iconClass} viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        );
      case 'instagram':
        return (
          <svg className={iconClass} viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        );
      case 'facebook':
        return (
          <svg className={iconClass} viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        );
      case 'youtube':
        return (
          <svg className={iconClass} viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        );
      case 'github':
        return (
          <svg className={iconClass} viewBox="0 0 24 24">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
        );
      default:
        return (
          <svg className={iconClass} viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        );
    }
  };

  const formatFollowerCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
      {links.map((link, index) => (
        <button
          key={index}
          onClick={() => onLinkClick(link.platform, link.url)}
          className="group flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 min-h-[44px] min-w-[120px]"
          aria-label={`Follow us on ${link.platform}${link.followerCount ? ` (${formatFollowerCount(link.followerCount)} followers)` : ''}`}
        >
          {/* Social Icon */}
          <div className="text-gray-600 group-hover:text-blue-600 transition-colors duration-300 mb-2">
            {getSocialIcon(link.platform)}
          </div>
          
          {/* Platform Name */}
          <span className="text-sm sm:text-base font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300 capitalize">
            {link.platform}
          </span>
          
          {/* Follower Count */}
          {link.followerCount && (
            <span className="text-xs sm:text-sm text-gray-500 group-hover:text-blue-500 transition-colors duration-300">
              {formatFollowerCount(link.followerCount)} followers
            </span>
          )}
        </button>
      ))}
    </div>
  );
}