import { render, screen, fireEvent } from '@testing-library/react';
import { Hero } from './Hero';
import { HeroSection } from '@/types';

/**
 * Hero Section Component Tests
 * Tests for headline, subheading, CTA button, and background image rendering
 * Requirements: 1.1, 1.2, 1.3, 1.4
 */

const mockHeroData: HeroSection = {
  headline: 'Build Your Dream Project',
  subheading: 'Get expert help from experienced professionals',
  ctaText: 'Book a Free Consultation',
  ctaLink: '#contact',
  backgroundImage: {
    url: '/assets/hero-bg.jpg',
    alt: 'Professional workspace',
    width: 1920,
    height: 1080,
    format: 'jpg',
  },
};

describe('Hero Component', () => {
  it('renders headline correctly', () => {
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    expect(screen.getByText('Build Your Dream Project')).toBeInTheDocument();
  });

  it('renders subheading correctly', () => {
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    expect(screen.getByText('Get expert help from experienced professionals')).toBeInTheDocument();
  });

  it('renders CTA button with correct text', () => {
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    const ctaButton = screen.getByRole('button', { name: /Book a Free Consultation/i });
    expect(ctaButton).toBeInTheDocument();
  });

  it('renders background image with alt text', () => {
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    const image = screen.getByAltText('Professional workspace');
    expect(image).toBeInTheDocument();
  });

  it('calls onConversion when CTA button is clicked', () => {
    const mockOnConversion = jest.fn();
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
        onConversion={mockOnConversion}
      />
    );
    
    const ctaButton = screen.getByRole('button', { name: /Book a Free Consultation/i });
    fireEvent.click(ctaButton);
    
    expect(mockOnConversion).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'cta_click',
        section: 'hero',
        metadata: { ctaText: 'Book a Free Consultation' },
      })
    );
  });

  it('navigates to Contact section when CTA button is clicked', () => {
    // Mock scrollIntoView
    Element.prototype.scrollIntoView = jest.fn();
    
    // Create mock Contact section
    const contactSection = document.createElement('div');
    contactSection.id = 'contact';
    document.body.appendChild(contactSection);
    
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    
    const ctaButton = screen.getByRole('button', { name: /Book a Free Consultation/i });
    fireEvent.click(ctaButton);
    
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
    });
    
    // Clean up
    document.body.removeChild(contactSection);
  });

  it('has proper accessibility attributes', () => {
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    
    const ctaButton = screen.getByRole('button');
    expect(ctaButton).toHaveAttribute('aria-label', 'Book a Free Consultation');
  });

  it('has minimum touch target size of 44px', () => {
    render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    
    const ctaButton = screen.getByRole('button');
    const styles = window.getComputedStyle(ctaButton);
    // Button has min-h-[44px] and min-w-[44px] classes
    expect(ctaButton).toHaveClass('min-h-[44px]', 'min-w-[44px]');
  });

  it('renders with responsive design classes', () => {
    const { container } = render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    
    const section = container.querySelector('section');
    expect(section).toHaveClass('min-h-screen', 'flex', 'items-center', 'justify-center');
  });

  it('renders headline with responsive text sizes', () => {
    const { container } = render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    
    const headline = container.querySelector('h1');
    expect(headline).toHaveClass('text-4xl', 'sm:text-5xl', 'lg:text-6xl');
  });

  it('renders subheading with responsive text sizes', () => {
    const { container } = render(
      <Hero
        data={mockHeroData}
        isVisible={true}
      />
    );
    
    const subheading = container.querySelector('p');
    expect(subheading).toHaveClass('text-lg', 'sm:text-xl', 'lg:text-2xl');
  });
});

