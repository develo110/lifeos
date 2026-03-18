'use client';

import Image from 'next/image';
import { AboutProps } from '@/types';
import { SECTION_IDS } from '@/lib/constants';

/**
 * About Section Component
 * Displays founder photo, story, experience, mission, and team members
 * Requirements: 2.1, 2.2, 2.3, 2.4, 2.5
 */

export function About({ data, isVisible, onConversion }: AboutProps) {
  return (
    <section
      id={SECTION_IDS.ABOUT}
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About {data.founderName}
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        {/* Founder Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 sm:mb-20">
          {/* Founder Photo */}
          <div className="order-2 lg:order-1">
            <div className="relative w-full max-w-md mx-auto lg:max-w-none">
              <div className="aspect-square relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={data.founderPhoto.url}
                  alt={data.founderPhoto.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100 rounded-full -z-10"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-200 rounded-full -z-10"></div>
            </div>
          </div>

          {/* Founder Story and Mission */}
          <div className="order-1 lg:order-2 space-y-8">
            {/* Personal Story */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4 relative">
                My Story
                <span className="absolute -bottom-2 left-0 w-16 h-0.5 bg-blue-600"></span>
              </h3>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed font-light">
                  {data.personalStory}
                </p>
              </div>
            </div>

            {/* Mission Statement - Prominently highlighted */}
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">
                      What Drives Me
                    </h4>
                    <blockquote className="text-xl text-gray-800 font-medium italic leading-relaxed">
                      "{data.mission}"
                    </blockquote>
                  </div>
                </div>
              </div>
              {/* Decorative quote mark */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Experience and Core Values */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16 sm:mb-20">
          {/* Experience */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6 relative">
              My Journey & Expertise
              <span className="absolute -bottom-2 left-0 w-20 h-0.5 bg-blue-600"></span>
            </h3>
            <div className="space-y-5">
              {data.experience.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-3 h-3 bg-blue-600 rounded-full mt-2 group-hover:scale-125 transition-transform duration-200"></div>
                  <p className="text-lg text-gray-700 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6 relative">
              What I Believe In
              <span className="absolute -bottom-2 left-0 w-20 h-0.5 bg-blue-600"></span>
            </h3>
            <div className="space-y-5">
              {data.coreValues.map((value, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-200">
                      <svg
                        className="w-4 h-4 text-blue-600"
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
                    </div>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Members */}
        {data.teamMembers && data.teamMembers.length > 0 && (
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 text-center mb-12">
              Meet the Team
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {data.teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="text-center group hover:transform hover:scale-105 transition-transform duration-300"
                >
                  {/* Team Member Photo */}
                  <div className="relative w-48 h-48 mx-auto mb-4 overflow-hidden rounded-full shadow-lg">
                    <Image
                      src={member.photo.url}
                      alt={member.photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Team Member Info */}
                  <h4 className="text-xl font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h4>
                  <p className="text-blue-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}