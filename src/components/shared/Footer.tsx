'use client';

import Link from 'next/link';
import { SECTION_IDS } from '@/lib/constants';

/**
 * Footer Component
 * Displays contact info and legal links
 * Provides easy access to legal documents and contact methods
 * Requirements: 11.11, 11.12
 */

interface FooterProps {
  contactEmail?: string;
  whatsappNumber?: string;
  companyName?: string;
}

export function Footer({ contactEmail, whatsappNumber, companyName = 'LifeOs' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleSectionClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">{companyName}</h3>
            <p className="text-sm sm:text-base text-gray-400">
              Building trust through transparency, authentic storytelling, and real results.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <button
                  onClick={() => handleSectionClick(SECTION_IDS.HERO)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSectionClick(SECTION_IDS.ABOUT)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSectionClick(SECTION_IDS.SERVICES)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSectionClick(SECTION_IDS.PORTFOLIO)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Portfolio
                </button>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">More</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <button
                  onClick={() => handleSectionClick(SECTION_IDS.TESTIMONIALS)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSectionClick(SECTION_IDS.FAQ)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleSectionClick(SECTION_IDS.CONTACT)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <button
                  onClick={() => {
                    handleSectionClick(SECTION_IDS.LEGAL);
                    // Small delay to ensure section is visible, then trigger document selection
                    setTimeout(() => {
                      const privacyButton = document.querySelector('[data-legal-doc="privacy-policy"]') as HTMLButtonElement;
                      if (privacyButton) privacyButton.click();
                    }, 100);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    handleSectionClick(SECTION_IDS.LEGAL);
                    setTimeout(() => {
                      const termsButton = document.querySelector('[data-legal-doc="terms-of-service"]') as HTMLButtonElement;
                      if (termsButton) termsButton.click();
                    }, 100);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    handleSectionClick(SECTION_IDS.LEGAL);
                    setTimeout(() => {
                      const refundButton = document.querySelector('[data-legal-doc="refund-policy"]') as HTMLButtonElement;
                      if (refundButton) refundButton.click();
                    }, 100);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Refund Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    handleSectionClick(SECTION_IDS.LEGAL);
                    setTimeout(() => {
                      const gstButton = document.querySelector('[data-legal-doc="gst-registration"]') as HTMLButtonElement;
                      if (gstButton) gstButton.click();
                    }, 100);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  GST Details
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
          <div className="space-y-3 text-sm sm:text-base">
            {contactEmail && (
              <div>
                <span className="text-gray-400">Email: </span>
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  {contactEmail}
                </a>
              </div>
            )}
            {whatsappNumber && (
              <div>
                <span className="text-gray-400">WhatsApp: </span>
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  {whatsappNumber}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm sm:text-base text-gray-400">
            &copy; {currentYear} {companyName}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <span className="sr-only">Twitter</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-7.007 3.747 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <span className="sr-only">LinkedIn</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <span className="sr-only">GitHub</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
