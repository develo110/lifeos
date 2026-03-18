'use client';

import { useState } from 'react';
import { FAQProps, FAQItem } from '@/types';
import { SECTION_IDS, FAQ_CATEGORIES } from '@/lib/constants';

/**
 * FAQ Section Component
 * Displays expandable FAQ items with category filtering
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.11
 */

export function FAQ({ data, isVisible, onConversion, expandedByDefault = [] }: FAQProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(expandedByDefault)
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter FAQ items by category
  const filteredFAQs = selectedCategory === 'all' 
    ? data 
    : data.filter(item => item.category === selectedCategory);

  // Get unique categories from data
  const availableCategories = Array.from(
    new Set(data.map(item => item.category))
  );

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      [FAQ_CATEGORIES.PRICING]: 'Pricing',
      [FAQ_CATEGORIES.TIMELINE]: 'Timeline',
      [FAQ_CATEGORIES.SUPPORT]: 'Support',
      [FAQ_CATEGORIES.PAYMENT]: 'Payment',
      [FAQ_CATEGORIES.REVISIONS]: 'Revisions',
      [FAQ_CATEGORIES.OTHER]: 'Other',
    };
    return labels[category] || category;
  };

  return (
    <section
      id={SECTION_IDS.FAQ}
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our services, process, and policies
          </p>
        </div>

        {/* Category Filter */}
        {availableCategories.length > 1 && (
          <div className="mb-8 sm:mb-12">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-sm sm:text-base font-medium transition-colors duration-200 min-h-[44px] ${
                  selectedCategory === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Questions
              </button>
              {availableCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm sm:text-base font-medium transition-colors duration-200 min-h-[44px] ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {getCategoryLabel(category)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* FAQ Items */}
        <div className="space-y-4 sm:space-y-6">
          {filteredFAQs.map((item) => (
            <FAQItemComponent
              key={item.id}
              item={item}
              isExpanded={expandedItems.has(item.id)}
              onToggle={() => toggleExpanded(item.id)}
            />
          ))}
        </div>

        {/* No results message */}
        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No questions found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * FAQ Item Component
 * Individual expandable FAQ item
 */
interface FAQItemComponentProps {
  item: FAQItem;
  isExpanded: boolean;
  onToggle: () => void;
}

function FAQItemComponent({ item, isExpanded, onToggle }: FAQItemComponentProps) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      {/* Question Button */}
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 sm:px-8 sm:py-6 text-left bg-white hover:bg-gray-50 transition-colors duration-200 min-h-[44px]"
        aria-expanded={isExpanded}
        aria-controls={`faq-answer-${item.id}`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 pr-4">
            {item.question}
          </h3>
          <div className="flex-shrink-0">
            <svg
              className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </button>

      {/* Answer Content */}
      <div
        id={`faq-answer-${item.id}`}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-4 sm:px-8 sm:pb-6 bg-gray-50">
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {item.answer}
            </p>
            {item.relatedLink && (
              <div className="mt-4">
                <a
                  href={item.relatedLink}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Learn more
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}