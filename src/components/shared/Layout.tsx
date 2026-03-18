'use client';

import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * Layout Component
 * Wrapper component for consistent structure across all pages
 * Includes Header and Footer with main content area
 * Requirements: 11.11, 11.12
 */

interface LayoutProps {
  children: ReactNode;
  contactEmail?: string;
  whatsappNumber?: string;
  companyName?: string;
}

export function Layout({
  children,
  contactEmail,
  whatsappNumber,
  companyName,
}: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow" role="main">
        {children}
      </main>

      {/* Footer */}
      <Footer
        contactEmail={contactEmail}
        whatsappNumber={whatsappNumber}
        companyName={companyName}
      />
    </div>
  );
}
