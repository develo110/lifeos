'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PortfolioProps, PortfolioProject } from '@/types';
import { SECTION_IDS, CONVERSION_EVENTS } from '@/lib/constants';

/**
 * Portfolio Section Component
 * Displays portfolio project cards with case study information
 * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6
 */

export function Portfolio({ data, isVisible, onConversion, onProjectClick }: PortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const handleProjectClick = (project: PortfolioProject) => {
    setSelectedProject(project);
    
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.PORTFOLIO,
        timestamp: new Date(),
        metadata: { projectId: project.id, clientName: project.clientName },
      });
    }

    // Call optional callback
    if (onProjectClick) {
      onProjectClick(project.id);
    }
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id={SECTION_IDS.PORTFOLIO}
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Portfolio
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Real projects, real results. See how we've helped clients achieve their goals with measurable outcomes.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {data.map((project) => (
            <PortfolioCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>

        {/* Portfolio Detail Modal */}
        {selectedProject && (
          <PortfolioModal
            project={selectedProject}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </section>
  );
}

/**
 * Portfolio Card Component
 * Individual portfolio project card
 */
interface PortfolioCardProps {
  project: PortfolioProject;
  onClick: () => void;
}

function PortfolioCard({ project, onClick }: PortfolioCardProps) {
  return (
    <div 
      className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${project.clientName} project`}
    >
      {/* Project Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <Image
          src={project.projectImage.url}
          alt={project.projectImage.alt}
          width={project.projectImage.width}
          height={project.projectImage.height}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Client Logo Overlay */}
        {project.clientLogo && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
            <Image
              src={project.clientLogo.url}
              alt={project.clientLogo.alt}
              width={60}
              height={30}
              className="h-6 w-auto object-contain"
            />
          </div>
        )}

        {/* View Details Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white rounded-full p-3">
            <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        {/* Client Name */}
        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {project.clientName}
        </h3>

        {/* Problem */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-red-600 mb-2 uppercase tracking-wide">
            Challenge
          </h4>
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-2">
            {project.problem}
          </p>
        </div>

        {/* Solution */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">
            Solution
          </h4>
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-2">
            {project.solution}
          </p>
        </div>

        {/* Key Results */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-green-600 mb-3 uppercase tracking-wide">
            Results
          </h4>
          <div className="space-y-2">
            {project.results.slice(0, 2).map((result, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                <span className="text-xs sm:text-sm text-gray-600">{result.metric}</span>
                <span className="text-sm sm:text-base font-bold text-green-600">{result.value}</span>
              </div>
            ))}
            {project.results.length > 2 && (
              <p className="text-xs sm:text-sm text-gray-500 text-center">
                +{project.results.length - 2} more results
              </p>
            )}
          </div>
        </div>

        {/* View Details Button */}
        <button className="w-full mt-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-colors duration-200 text-sm sm:text-base min-h-[44px]">
          View Case Study
        </button>
      </div>
    </div>
  );
}

/**
 * Portfolio Modal Component
 * Detailed view of portfolio project
 */
interface PortfolioModalProps {
  project: PortfolioProject;
  onClose: () => void;
}

function PortfolioModal({ project, onClose }: PortfolioModalProps) {
  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {project.clientLogo && (
              <Image
                src={project.clientLogo.url}
                alt={project.clientLogo.alt}
                width={80}
                height={40}
                className="h-8 w-auto object-contain"
              />
            )}
            <h2 className="text-2xl font-bold text-gray-900">
              {project.clientName}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {/* Project Image */}
          <div className="mb-8">
            <Image
              src={project.projectImage.url}
              alt={project.projectImage.alt}
              width={project.projectImage.width}
              height={project.projectImage.height}
              className="w-full h-64 sm:h-80 object-cover rounded-lg"
            />
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Problem */}
            <div>
              <h3 className="text-lg font-semibold text-red-600 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                The Challenge
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {project.problem}
              </p>
            </div>

            {/* Solution */}
            <div>
              <h3 className="text-lg font-semibold text-blue-600 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
                Our Solution
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-green-600 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Measurable Results
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.results.map((result, index) => (
                <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">
                    {result.value}
                  </div>
                  <div className="text-sm sm:text-base font-medium text-green-800 mb-1">
                    {result.metric}
                  </div>
                  {result.description && (
                    <div className="text-xs sm:text-sm text-green-700">
                      {result.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Case Study Link */}
          {project.caseStudyUrl && (
            <div className="text-center">
              <a
                href={project.caseStudyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 min-h-[44px]"
              >
                Read Full Case Study
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}