'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { TestimonialsProps, Testimonial } from '@/types';
import { SECTION_IDS, CONVERSION_EVENTS, TESTIMONIAL_ROTATION } from '@/lib/constants';

/**
 * Testimonials Section Component
 * Displays client testimonials with carousel/rotation functionality
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9
 */

export function Testimonials({ 
  data, 
  isVisible, 
  onConversion, 
  autoRotate = true, 
  rotationInterval = TESTIMONIAL_ROTATION.DEFAULT_INTERVAL 
}: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoRotate);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-rotation logic
  useEffect(() => {
    if (isPlaying && data.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % data.length);
      }, rotationInterval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, data.length, rotationInterval]);

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? data.length - 1 : prevIndex - 1
    );
    
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.TESTIMONIALS,
        timestamp: new Date(),
        metadata: { action: 'previous_testimonial', currentIndex },
      });
    }
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % data.length);
    
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.TESTIMONIALS,
        timestamp: new Date(),
        metadata: { action: 'next_testimonial', currentIndex },
      });
    }
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.TESTIMONIALS,
        timestamp: new Date(),
        metadata: { action: 'dot_navigation', targetIndex: index },
      });
    }
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section
      id={SECTION_IDS.TESTIMONIALS}
      className="py-16 sm:py-20 lg:py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Client Success Stories
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Hear from clients who've achieved real results working with us.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Main Testimonial Display */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {data.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <TestimonialCard 
                    testimonial={testimonial}
                    isActive={index === currentIndex}
                    onConversion={onConversion}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          {data.length > 1 && (
            <>
              {/* Previous/Next Buttons */}
              <button
                onClick={handlePrevious}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-50 shadow-lg rounded-full p-3 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Previous testimonial"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-50 shadow-lg rounded-full p-3 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Next testimonial"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Carousel Controls */}
        {data.length > 1 && (
          <div className="flex items-center justify-center mt-8 space-x-4">
            {/* Dot Indicators */}
            <div className="flex space-x-2">
              {data.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                    index === currentIndex
                      ? 'bg-blue-600'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                >
                  <span className="sr-only">Testimonial {index + 1}</span>
                </button>
              ))}
            </div>

            {/* Play/Pause Button */}
            <button
              onClick={togglePlayPause}
              className="ml-4 p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={isPlaying ? 'Pause auto-rotation' : 'Start auto-rotation'}
            >
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          </div>
        )}

        {/* Testimonial Counter */}
        <div className="text-center mt-6">
          <p className="text-sm sm:text-base text-gray-500">
            {currentIndex + 1} of {data.length} testimonials
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Testimonial Card Component
 * Individual testimonial display with client info and outcomes
 */
interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive: boolean;
  onConversion?: (event: any) => void;
}

function TestimonialCard({ testimonial, isActive, onConversion }: TestimonialCardProps) {
  const [showVideo, setShowVideo] = useState(false);

  const handleVideoPlay = () => {
    setShowVideo(true);
    
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CTA_CLICK as 'cta_click',
        section: SECTION_IDS.TESTIMONIALS,
        timestamp: new Date(),
        metadata: { 
          action: 'video_play', 
          clientName: testimonial.clientName,
          testimonialId: testimonial.id 
        },
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
        {/* Video Testimonial */}
        {testimonial.videoUrl && (
          <div className="mb-8">
            {!showVideo ? (
              <div className="relative">
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={testimonial.clientPhoto.url}
                    alt={testimonial.clientPhoto.alt}
                    width={testimonial.clientPhoto.width}
                    height={testimonial.clientPhoto.height}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button
                      onClick={handleVideoPlay}
                      className="bg-white/90 hover:bg-white rounded-full p-4 transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center"
                      aria-label="Play video testimonial"
                    >
                      <svg className="w-8 h-8 text-blue-600 ml-1" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src={testimonial.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={`Video testimonial from ${testimonial.clientName}`}
                />
              </div>
            )}
          </div>
        )}

        {/* Testimonial Content */}
        <div className="text-center">
          {/* Quote Icon */}
          <div className="flex justify-center mb-6">
            <svg className="w-12 h-12 text-blue-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
            </svg>
          </div>

          {/* Testimonial Text */}
          <blockquote className="text-xl sm:text-2xl text-gray-900 font-medium leading-relaxed mb-8">
            "{testimonial.testimonialText}"
          </blockquote>

          {/* Rating */}
          {testimonial.rating && (
            <div className="flex justify-center mb-6">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating! ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          )}

          {/* Client Info */}
          <div className="flex items-center justify-center space-x-4">
            <div className="flex-shrink-0">
              <Image
                src={testimonial.clientPhoto.url}
                alt={testimonial.clientPhoto.alt}
                width={64}
                height={64}
                className="w-16 h-16 rounded-full object-cover"
              />
            </div>
            <div className="text-left">
              <div className="font-semibold text-gray-900 text-lg">
                {testimonial.clientName}
              </div>
              <div className="text-gray-600">
                {testimonial.clientTitle}
              </div>
              <div className="text-gray-500 text-sm sm:text-base">
                {testimonial.clientCompany}
              </div>
            </div>
          </div>

          {/* Specific Outcomes */}
          {testimonial.specificOutcomes && testimonial.specificOutcomes.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Key Results Achieved
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {testimonial.specificOutcomes.map((outcome, index) => (
                  <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="text-sm sm:text-base font-medium text-green-800">
                      {outcome}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}