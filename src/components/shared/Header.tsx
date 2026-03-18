'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SECTION_IDS } from '@/lib/constants';

/**
 * Header Component
 * Displays navigation menu with links to all 10 sections
 * Responsive design with mobile menu toggle
 * Smooth scroll navigation with active section highlighting
 * Requirements: 11.11, 11.12
 */

interface NavLink {
  label: string;
  id: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Hero', id: SECTION_IDS.HERO },
  { label: 'About', id: SECTION_IDS.ABOUT },
  { label: 'Services', id: SECTION_IDS.SERVICES },
  { label: 'Portfolio', id: SECTION_IDS.PORTFOLIO },
  { label: 'Testimonials', id: SECTION_IDS.TESTIMONIALS },
  { label: 'Process', id: SECTION_IDS.PROCESS },
  { label: 'Social Proof', id: SECTION_IDS.SOCIAL_PROOF },
  { label: 'FAQ', id: SECTION_IDS.FAQ },
  { label: 'Contact', id: SECTION_IDS.CONTACT },
  { label: 'Legal', id: SECTION_IDS.LEGAL },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(SECTION_IDS.HERO);

  // Track active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(link => link.id);
      const scrollPosition = window.scrollY + 100; // Offset for header height

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    // Close mobile menu
    setIsMobileMenuOpen(false);

    // Smooth scroll to section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isActive = (sectionId: string) => activeSection === sectionId;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm" role="banner">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" role="navigation" aria-label="Main navigation">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <Link href="#hero" className="flex items-center gap-0.5 group select-none">
              <span className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 drop-shadow-sm group-hover:from-cyan-400 group-hover:via-blue-500 group-hover:to-violet-600 transition-all duration-500">
                Life
              </span>
              <span className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-orange-400 via-pink-500 to-rose-500 group-hover:from-rose-500 group-hover:via-pink-500 group-hover:to-orange-400 transition-all duration-500">
                Os
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-2 rounded-md text-sm sm:text-base font-medium transition-colors ${
                  isActive(link.id)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                aria-current={isActive(link.id) ? 'page' : undefined}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive(link.id)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                  aria-current={isActive(link.id) ? 'page' : undefined}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
