import { render, screen, fireEvent } from '@testing-library/react';
import { Services } from './Services';

/**
 * Services Section Component Tests
 * Tests for service cards, CTA buttons, and navigation
 * Requirements: 3.1, 3.2, 3.3, 3.4, 1.5, 11.11
 */

const mockServicesData = [
  {
    id: 'web-development',
    title: 'Custom Web Development',
    description: 'Full-stack web applications built with modern technologies.',
    problemsSolved: [
      'Outdated website technology',
      'Poor mobile experience',
    ],
    targetAudience: 'Growing businesses and startups',
    outcomes: [
      'Lightning-fast website performance',
      'Mobile-first responsive design',
    ],
    pricing: 'Starting at $5,000',
    icon: {
      url: '/assets/icons/web-development.svg',
      alt: 'Web Development Icon',
      width: 48,
      height: 48,
    },
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    description: 'Complete online stores with payment processing.',
    problemsSolved: [
      'High cart abandonment rates',
      'Complex checkout processes',
    ],
    targetAudience: 'Retail businesses and product creators',
    outcomes: [
      'Streamlined checkout process',
      'Integrated payment processing',
    ],
    pricing: 'Starting at $8,000',
  },
];

describe('Services Component', () => {
  beforeEach(() => {
    // Mock scrollIntoView
    Element.prototype.scrollIntoView = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders all service cards', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    expect(screen.getByText('Custom Web Development')).toBeInTheDocument();
    expect(screen.getByText('E-commerce Solutions')).toBeInTheDocument();
  });

  it('renders service descriptions', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    expect(screen.getByText(/Full-stack web applications/i)).toBeInTheDocument();
    expect(screen.getByText(/Complete online stores/i)).toBeInTheDocument();
  });

  it('renders problems solved for each service', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    expect(screen.getByText('Outdated website technology')).toBeInTheDocument();
    expect(screen.getByText('High cart abandonment rates')).toBeInTheDocument();
  });

  it('renders target audience for each service', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    expect(screen.getByText('Growing businesses and startups')).toBeInTheDocument();
    expect(screen.getByText('Retail businesses and product creators')).toBeInTheDocument();
  });

  it('renders expected outcomes for each service', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    expect(screen.getByText('Lightning-fast website performance')).toBeInTheDocument();
    expect(screen.getByText('Streamlined checkout process')).toBeInTheDocument();
  });

  it('renders pricing for each service', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    expect(screen.getByText('Starting at $5,000')).toBeInTheDocument();
    expect(screen.getByText('Starting at $8,000')).toBeInTheDocument();
  });

  it('renders CTA buttons for each service', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    const ctaButtons = screen.getAllByText('Get Started');
    expect(ctaButtons).toHaveLength(2);
  });

  it('navigates to Contact section when CTA button is clicked', () => {
    // Create mock Contact section
    const contactSection = document.createElement('div');
    contactSection.id = 'contact';
    document.body.appendChild(contactSection);
    
    render(<Services data={mockServicesData} isVisible={true} />);
    
    const ctaButtons = screen.getAllByText('Get Started');
    fireEvent.click(ctaButtons[0]);
    
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
    });
    
    // Clean up
    document.body.removeChild(contactSection);
  });

  it('calls onConversion when CTA button is clicked', () => {
    const mockOnConversion = jest.fn();
    
    render(
      <Services
        data={mockServicesData}
        isVisible={true}
        onConversion={mockOnConversion}
      />
    );
    
    const ctaButtons = screen.getAllByText('Get Started');
    fireEvent.click(ctaButtons[0]);
    
    expect(mockOnConversion).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'cta_click',
        section: 'services',
        metadata: {
          serviceId: 'web-development',
          serviceTitle: 'Custom Web Development',
        },
      })
    );
  });

  it('tracks different services when different CTA buttons are clicked', () => {
    const mockOnConversion = jest.fn();
    
    render(
      <Services
        data={mockServicesData}
        isVisible={true}
        onConversion={mockOnConversion}
      />
    );
    
    const ctaButtons = screen.getAllByText('Get Started');
    
    // Click first service CTA
    fireEvent.click(ctaButtons[0]);
    expect(mockOnConversion).toHaveBeenCalledWith(
      expect.objectContaining({
        metadata: {
          serviceId: 'web-development',
          serviceTitle: 'Custom Web Development',
        },
      })
    );
    
    // Click second service CTA
    fireEvent.click(ctaButtons[1]);
    expect(mockOnConversion).toHaveBeenCalledWith(
      expect.objectContaining({
        metadata: {
          serviceId: 'ecommerce-solutions',
          serviceTitle: 'E-commerce Solutions',
        },
      })
    );
  });

  it('has minimum touch target size of 44px for CTA buttons', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    const ctaButtons = screen.getAllByText('Get Started');
    ctaButtons.forEach((button) => {
      expect(button).toHaveClass('min-h-[44px]');
    });
  });

  it('renders service icons when provided', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    const icon = screen.getByAltText('Web Development Icon');
    expect(icon).toBeInTheDocument();
  });

  it('renders section header', () => {
    render(<Services data={mockServicesData} isVisible={true} />);
    
    expect(screen.getByText('Services')).toBeInTheDocument();
  });
});

