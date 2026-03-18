import { render, screen, fireEvent } from '@testing-library/react';
import { FAQ } from './FAQ';
import { FAQItem } from '@/types';

// Sample FAQ data for testing
const mockFAQData: FAQItem[] = [
  {
    id: 'test-pricing',
    question: 'How much does it cost?',
    answer: 'Pricing varies based on project scope and complexity.',
    category: 'pricing',
  },
  {
    id: 'test-timeline',
    question: 'How long does it take?',
    answer: 'Most projects take 4-8 weeks to complete.',
    category: 'timeline',
  },
  {
    id: 'test-support',
    question: 'Do you provide support?',
    answer: 'Yes, we provide 30 days of free support after launch.',
    category: 'support',
    relatedLink: '#contact',
  },
];

describe('FAQ Component', () => {
  it('renders FAQ section with title', () => {
    render(<FAQ data={mockFAQData} isVisible={true} />);
    
    expect(screen.getByText('Frequently Asked Questions')).toBeInTheDocument();
    expect(screen.getByText('Get answers to common questions about our services, process, and policies')).toBeInTheDocument();
  });

  it('displays all FAQ questions', () => {
    render(<FAQ data={mockFAQData} isVisible={true} />);
    
    expect(screen.getByText('How much does it cost?')).toBeInTheDocument();
    expect(screen.getByText('How long does it take?')).toBeInTheDocument();
    expect(screen.getByText('Do you provide support?')).toBeInTheDocument();
  });

  it('expands and collapses FAQ items when clicked', () => {
    render(<FAQ data={mockFAQData} isVisible={true} />);
    
    const firstQuestion = screen.getByText('How much does it cost?');
    
    // Initially, answer should not be visible
    expect(screen.queryByText('Pricing varies based on project scope and complexity.')).not.toBeInTheDocument();
    
    // Click to expand
    fireEvent.click(firstQuestion);
    
    // Answer should now be visible
    expect(screen.getByText('Pricing varies based on project scope and complexity.')).toBeInTheDocument();
    
    // Click to collapse
    fireEvent.click(firstQuestion);
    
    // Answer should be hidden again (note: due to CSS transitions, text might still be in DOM but hidden)
    const answerElement = screen.getByText('Pricing varies based on project scope and complexity.');
    expect(answerElement.closest('[id^="faq-answer-"]')).toHaveClass('max-h-0');
  });

  it('displays category filter buttons', () => {
    render(<FAQ data={mockFAQData} isVisible={true} />);
    
    expect(screen.getByText('All Questions')).toBeInTheDocument();
    expect(screen.getByText('Pricing')).toBeInTheDocument();
    expect(screen.getByText('Timeline')).toBeInTheDocument();
    expect(screen.getByText('Support')).toBeInTheDocument();
  });

  it('filters FAQ items by category', () => {
    render(<FAQ data={mockFAQData} isVisible={true} />);
    
    // Click on Pricing category
    fireEvent.click(screen.getByText('Pricing'));
    
    // Only pricing question should be visible
    expect(screen.getByText('How much does it cost?')).toBeInTheDocument();
    expect(screen.queryByText('How long does it take?')).not.toBeInTheDocument();
    expect(screen.queryByText('Do you provide support?')).not.toBeInTheDocument();
  });

  it('displays related links when available', () => {
    render(<FAQ data={mockFAQData} isVisible={true} />);
    
    // Expand the support question which has a related link
    const supportQuestion = screen.getByText('Do you provide support?');
    fireEvent.click(supportQuestion);
    
    // Check for the "Learn more" link
    expect(screen.getByText('Learn more')).toBeInTheDocument();
  });

  it('handles expandedByDefault prop', () => {
    render(<FAQ data={mockFAQData} isVisible={true} expandedByDefault={['test-pricing']} />);
    
    // The pricing question should be expanded by default
    expect(screen.getByText('Pricing varies based on project scope and complexity.')).toBeInTheDocument();
  });
});