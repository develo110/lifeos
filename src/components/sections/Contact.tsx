'use client';

import { useState } from 'react';
import { ContactProps, ContactFormSubmission } from '@/types';
import { SECTION_IDS, CONVERSION_EVENTS, ERROR_MESSAGES, SUCCESS_MESSAGES, VALIDATION_PATTERNS, TOUCH_TARGET_SIZE } from '@/lib/constants';

/**
 * Contact Section Component
 * Displays contact form, WhatsApp, email, and calendar booking options
 * Mobile-friendly with proper validation and error handling
 * Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9, 9.10, 9.11, 9.12, 11.7
 */

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact({ data, isVisible, onConversion, onFormSubmit }: ContactProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = ERROR_MESSAGES.REQUIRED_FIELD;
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (!VALIDATION_PATTERNS.EMAIL.test(formData.email)) {
      newErrors.email = ERROR_MESSAGES.INVALID_EMAIL;
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = ERROR_MESSAGES.REQUIRED_FIELD;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const submission: ContactFormSubmission = {
        ...formData,
        submittedAt: new Date(),
      };

      // Submit to API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit form');
      }

      // Call the optional form submission handler
      if (onFormSubmit) {
        await onFormSubmit(submission);
      }

      // Track conversion event
      if (onConversion) {
        onConversion({
          type: CONVERSION_EVENTS.FORM_SUBMIT as 'form_submit',
          section: SECTION_IDS.CONTACT,
          timestamp: new Date(),
          metadata: { email: formData.email },
        });
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle WhatsApp click
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in your services and would like to discuss my project.`
    );
    const whatsappUrl = `https://wa.me/${data.whatsappNumber.replace(/[^\d]/g, '')}?text=${message}`;
    
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.WHATSAPP_CLICK as 'whatsapp_click',
        section: SECTION_IDS.CONTACT,
        timestamp: new Date(),
        metadata: { whatsappNumber: data.whatsappNumber },
      });
    }

    window.open(whatsappUrl, '_blank');
  };

  // Handle calendar booking click
  const handleCalendarClick = () => {
    // Track conversion event
    if (onConversion) {
      onConversion({
        type: CONVERSION_EVENTS.CALENDAR_BOOK as 'calendar_book',
        section: SECTION_IDS.CONTACT,
        timestamp: new Date(),
        metadata: { calendlyUrl: data.calendlyUrl },
      });
    }

    window.open(data.calendlyUrl, '_blank');
  };

  return (
    <section
      id={SECTION_IDS.CONTACT}
      className="py-16 sm:py-20 lg:py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to start your project? Choose the contact method that works best for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-base ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Your full name"
                  style={{ minHeight: `${TOUCH_TARGET_SIZE}px` }}
                />
                {errors.name && (
                  <p className="mt-1 text-sm sm:text-base text-red-600">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-base ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="your.email@example.com"
                  style={{ minHeight: `${TOUCH_TARGET_SIZE}px` }}
                />
                {errors.email && (
                  <p className="mt-1 text-sm sm:text-base text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-base resize-vertical ${
                    errors.message ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Tell us about your project..."
                />
                {errors.message && (
                  <p className="mt-1 text-sm sm:text-base text-red-600">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-base"
                style={{ minHeight: `${TOUCH_TARGET_SIZE}px` }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 text-sm sm:text-base">{SUCCESS_MESSAGES.FORM_SUBMITTED}</p>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm sm:text-base">{ERROR_MESSAGES.FORM_SUBMISSION_FAILED}</p>
                </div>
              )}
            </form>
          </div>

          {/* Contact Options */}
          <div className="space-y-6">
            {/* WhatsApp */}
            <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">WhatsApp</h3>
                  <p className="text-gray-600">Quick response via WhatsApp</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Get instant responses to your questions. Perfect for quick discussions and project inquiries.
              </p>
              <p className="text-sm text-gray-600 mb-4">
                <strong>Response time:</strong> Usually within 1 hour during business hours
              </p>
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-base"
                style={{ minHeight: `${TOUCH_TARGET_SIZE}px` }}
              >
                Message on WhatsApp
              </button>
              <p className="text-sm text-gray-500 mt-2 text-center">
                {data.whatsappNumber}
              </p>
            </div>

            {/* Email */}
            <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-600">Detailed project discussions</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Send detailed project requirements and get comprehensive responses with proposals and timelines.
              </p>
              <p className="text-sm text-gray-600 mb-4">
                <strong>Response time:</strong> {data.responseTimeExpectation}
              </p>
              <a
                href={`mailto:${data.email}`}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-base inline-block text-center"
                style={{ minHeight: `${TOUCH_TARGET_SIZE}px`, lineHeight: `${TOUCH_TARGET_SIZE - 24}px` }}
              >
                Send Email
              </a>
              <p className="text-sm text-gray-500 mt-2 text-center">
                {data.email}
              </p>
            </div>

            {/* Calendar Booking */}
            <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Book a Call</h3>
                  <p className="text-gray-600">Free consultation call</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Schedule a free 30-minute consultation to discuss your project in detail and get personalized recommendations.
              </p>
              <p className="text-sm text-gray-600 mb-4">
                <strong>Duration:</strong> 30 minutes • <strong>Cost:</strong> Free
              </p>
              <button
                onClick={handleCalendarClick}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-base"
                style={{ minHeight: `${TOUCH_TARGET_SIZE}px` }}
              >
                Book Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}