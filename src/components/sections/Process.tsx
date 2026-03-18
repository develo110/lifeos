'use client';

import Image from 'next/image';
import { ProcessProps } from '@/types';
import { SECTION_IDS, CONVERSION_EVENTS } from '@/lib/constants';

/**
 * Process Section Component
 * Displays process steps with visual progression indicators
 * Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.7
 */

export function Process({ data, isVisible, onConversion }: ProcessProps) {
  const handleProcessCTAClick = (stepNumber: number, stepTitle: string) => {
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.PROCESS,
        timestamp: new Date(),
        metadata: { stepNumber, stepTitle },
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
      id={SECTION_IDS.PROCESS}
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Process
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            A transparent, step-by-step workflow designed to deliver exceptional results
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line - Hidden on mobile, visible on larger screens */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-200 h-full top-0"></div>
          
          <div className="space-y-12 lg:space-y-16">
            {data.map((step, index) => (
              <ProcessStepCard
                key={step.stepNumber}
                step={step}
                isEven={index % 2 === 0}
                isLast={index === data.length - 1}
                onCTAClick={() => handleProcessCTAClick(step.stepNumber, step.title)}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <button
            onClick={() => handleProcessCTAClick(0, 'Get Started')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 text-lg min-h-[44px]"
            aria-label="Start the process with us"
          >
            Ready to Get Started?
          </button>
        </div>
      </div>
    </section>
  );
}

/**
 * Process Step Card Component
 * Individual process step with timeline and responsibilities
 */
interface ProcessStepCardProps {
  step: {
    stepNumber: number;
    title: string;
    description: string;
    timeline: string;
    clientResponsibilities: string[];
    deliverables: string[];
    icon?: {
      url: string;
      alt: string;
      width: number;
      height: number;
    };
  };
  isEven: boolean;
  isLast: boolean;
  onCTAClick: () => void;
}

function ProcessStepCard({ step, isEven, isLast, onCTAClick }: ProcessStepCardProps) {
  return (
    <div className={`relative flex flex-col lg:flex-row items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12`}>
      {/* Step Number Circle - Centered on connecting line */}
      <div className="relative z-10 flex-shrink-0">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-2xl font-bold text-white">{step.stepNumber}</span>
        </div>
      </div>

      {/* Step Content Card */}
      <div className={`flex-1 bg-gray-50 rounded-lg p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow duration-300 ${isEven ? 'lg:ml-8' : 'lg:mr-8'}`}>
        {/* Step Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="flex items-center mb-4 sm:mb-0">
            {/* Step Icon */}
            {step.icon && (
              <div className="w-12 h-12 mr-4 flex-shrink-0">
                <Image
                  src={step.icon.url}
                  alt={step.icon.alt}
                  width={step.icon.width}
                  height={step.icon.height}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
              {step.title}
            </h3>
          </div>
          
          {/* Timeline Badge */}
          <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm sm:text-base font-semibold whitespace-nowrap">
            {step.timeline}
          </div>
        </div>

        {/* Step Description */}
        <p className="text-gray-700 mb-6 leading-relaxed">
          {step.description}
        </p>

        {/* Two Column Layout for Responsibilities and Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Client Responsibilities */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              <svg className="w-5 h-5 text-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              Your Role:
            </h4>
            <ul className="space-y-2">
              {step.clientResponsibilities.map((responsibility, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="w-4 h-4 text-orange-500 mt-1 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700 text-sm sm:text-base">{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deliverables */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
              </svg>
              What You'll Get:
            </h4>
            <ul className="space-y-2">
              {step.deliverables.map((deliverable, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700 text-sm sm:text-base">{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}