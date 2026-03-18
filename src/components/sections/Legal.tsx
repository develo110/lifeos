'use client';

import { useState } from 'react';
import { LegalProps, LegalDocument } from '@/types';
import { SECTION_IDS, LEGAL_DOCUMENT_TYPES } from '@/lib/constants';

/**
 * Legal Section Component
 * Displays legal documents with navigation and proper formatting
 * Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10, 10.11, 10.12
 */

export function Legal({ data, isVisible, onConversion }: LegalProps) {
  const [selectedDocument, setSelectedDocument] = useState<string>(
    data.length > 0 ? data[0].id : ''
  );

  // Get the currently selected document
  const currentDocument = data.find(doc => doc.id === selectedDocument);

  const getDocumentTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      [LEGAL_DOCUMENT_TYPES.PRIVACY]: 'Privacy Policy',
      [LEGAL_DOCUMENT_TYPES.TERMS]: 'Terms of Service',
      [LEGAL_DOCUMENT_TYPES.REFUND]: 'Refund Policy',
      [LEGAL_DOCUMENT_TYPES.GST]: 'GST & Registration Details',
    };
    return labels[type] || type;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date));
  };

  return (
    <section
      id={SECTION_IDS.LEGAL}
      className="py-16 sm:py-20 lg:py-24 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Legal Information
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Transparency and compliance information for your peace of mind
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Document Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Legal Documents
              </h3>
              <nav className="space-y-2">
                {data.map((document) => (
                  <button
                    key={document.id}
                    data-legal-doc={document.id}
                    onClick={() => setSelectedDocument(document.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 min-h-[44px] ${
                      selectedDocument === document.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="text-sm sm:text-base font-medium">
                      {getDocumentTypeLabel(document.type)}
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Document Content */}
          <div className="lg:col-span-3">
            {currentDocument ? (
              <DocumentDisplay document={currentDocument} />
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                <p className="text-gray-500 text-lg">
                  No legal documents available.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Document Display Component
 * Displays individual legal document with proper formatting
 */
interface DocumentDisplayProps {
  document: LegalDocument;
}

function DocumentDisplay({ document }: DocumentDisplayProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Document Header */}
      <div className="border-b border-gray-200 px-6 py-4 sm:px-8 sm:py-6">
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          {document.title}
        </h3>
        <p className="text-sm sm:text-base text-gray-500">
          Last updated: {formatDate(document.lastUpdated)}
        </p>
      </div>

      {/* Document Content */}
      <div className="px-6 py-6 sm:px-8 sm:py-8">
        <div className="prose prose-gray max-w-none">
          <div 
            className="text-gray-700 leading-relaxed whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: document.content }}
          />
        </div>
      </div>
    </div>
  );
}