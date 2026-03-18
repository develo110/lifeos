'use client';

import Image from 'next/image';
import { ServicesProps } from '@/types';
import { SECTION_IDS, CONVERSION_EVENTS } from '@/lib/constants';

/**
 * Services Section Component
 * Displays service cards with problem-solution mapping
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7
 */

export function Services({ data, isVisible, onConversion }: ServicesProps) {
  const handleServiceCTAClick = (serviceId: string, serviceTitle: string) => {
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.SERVICES,
        timestamp: new Date(),
        metadata: { serviceId, serviceTitle },
      });
    }

    // Navigate to Contact section
    const contactElement = document.getElementById(SECTION_IDS.CONTACT);
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id={SECTION_IDS.SERVICES}
      className="min-h-screen flex items-center justify-center bg-gray-50"
    >
      <section className="py-16 sm:py-20 lg:py-24 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Services
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Tailored solutions to solve your specific challenges and drive measurable results
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {data.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onCTAClick={() => handleServiceCTAClick(service.id, service.title)}
            />
          ))}
        </div>
      </div>
      </section>
    </div>
  );
}

/**
 * Service Card Component
 * Individual service card with problem-solution mapping
 */
interface ServiceCardProps {
  service: {
    id: string;
    title: string;
    description: string;
    problemsSolved: string[];
    targetAudience: string;
    outcomes: string[];
    pricing?: string;
    icon?: {
      url: string;
      alt: string;
      width: number;
      height: number;
    };
  };
  onCTAClick: () => void;
}

function ServiceCard({ service, onCTAClick }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 sm:p-8 h-full flex flex-col">
      {/* Service Icon */}
      {service.icon && (
        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 relative">
            <Image
              src={service.icon.url}
              alt={service.icon.alt}
              width={service.icon.width}
              height={service.icon.height}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}

      {/* Service Title */}
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 text-center">
        {service.title}
      </h3>

      {/* Service Description */}
      <p className="text-gray-600 mb-6 leading-relaxed">
        {service.description}
      </p>

      {/* Problems Solved */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-3">
          Problems We Solve:
        </h4>
        <ul className="space-y-2">
          {service.problemsSolved.map((problem, index) => (
            <li key={index} className="flex items-start">
              <svg
                className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-gray-700 text-sm sm:text-base">{problem}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Target Audience */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-3">
          Perfect For:
        </h4>
        <p className="text-gray-700 bg-blue-50 p-3 rounded-lg text-sm sm:text-base">
          {service.targetAudience}
        </p>
      </div>

      {/* Expected Outcomes */}
      <div className="mb-6 flex-grow">
        <h4 className="text-lg font-semibold text-gray-900 mb-3">
          What You'll Get:
        </h4>
        <ul className="space-y-2">
          {service.outcomes.map((outcome, index) => (
            <li key={index} className="flex items-start">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-gray-700 text-sm sm:text-base">{outcome}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Pricing */}
      <div className="mb-6">
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-gray-900">
            {service.pricing || "Contact for pricing"}
          </p>
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={onCTAClick}
        className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 min-h-[44px]"
        aria-label={`Get started with ${service.title}`}
      >
        Get Started
      </button>
    </div>
  );
}