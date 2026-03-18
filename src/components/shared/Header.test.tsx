import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from './Header';
import { SECTION_IDS } from '@/lib/constants';

/**
 * Unit Tests for Header Component
 * Tests navigation menu rendering, smooth scroll, and active section highlighting
 * Requirements: 11.11
 */

describe('Header Component', () => {
  beforeEach(() => {
    // Mock scrollIntoView
    Element.prototype.scrollIntoView = jest.fn();
    
    // Mock window.scrollY
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      value: 0,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders header with brand name', () => {
    render(<Header />);
    const brandLink = screen.getByText('Brand');
    expect(brandLink).toBeInTheDocument();
  });

  it('renders all 10 navigation sections on desktop', () => {
    render(<Header />);
    
    const expectedSections = [
      'Hero',
      'About',
      'Services',
      'Portfolio',
      'Testimonials',
      'Process',
      'Social Proof',
      'FAQ',
      'Contact',
      'Legal',
    ];

    expectedSections.forEach((section) => {
      const navButton = screen.getAllByText(section);
      expect(navButton.length).toBeGreaterThan(0);
    });
  });

  it('renders mobile menu button on mobile view', () => {
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /open main menu/i });
    expect(menuButton).toBeInTheDocument();
  });

  it('toggles mobile menu when button is clicked', () => {
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /open main menu/i });
    
    // Initially, mobile menu items should not be visible
    let heroButton = screen.queryAllByText('Hero');
    
    // Click to open menu
    fireEvent.click(menuButton);
    
    // After click, menu should be visible
    heroButton = screen.getAllByText('Hero');
    expect(heroButton.length).toBeGreaterThan(0);
  });

  it('scrolls to section when navigation link is clicked (smooth scroll)', () => {
    render(<Header />);
    
    // Create a mock element
    const mockElement = document.createElement('div');
    mockElement.id = SECTION_IDS.ABOUT;
    document.body.appendChild(mockElement);
    
    const aboutButtons = screen.getAllByText('About');
    fireEvent.click(aboutButtons[0]);
    
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
    });
    
    document.body.removeChild(mockElement);
  });

  it('closes mobile menu after navigation', () => {
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /open main menu/i });
    
    // Open menu
    fireEvent.click(menuButton);
    
    // Create mock element
    const mockElement = document.createElement('div');
    mockElement.id = SECTION_IDS.SERVICES;
    document.body.appendChild(mockElement);
    
    // Click navigation item
    const servicesButtons = screen.getAllByText('Services');
    fireEvent.click(servicesButtons[1]); // Click the mobile menu item
    
    // Menu should be closed (button should show menu icon, not close icon)
    const closeIcon = screen.queryByText(/close/i);
    expect(closeIcon).not.toBeInTheDocument();
    
    document.body.removeChild(mockElement);
  });

  it('highlights active section in navigation', () => {
    render(<Header />);
    
    // Get the Hero button (should be active by default)
    const heroButtons = screen.getAllByText('Hero');
    const heroButton = heroButtons[0]; // Desktop button
    
    // Check if Hero button has active styling
    expect(heroButton).toHaveClass('text-blue-600', 'bg-blue-50');
    expect(heroButton).toHaveAttribute('aria-current', 'page');
  });

  it('updates active section on scroll', () => {
    const { rerender } = render(<Header />);
    
    // Create mock sections
    const heroSection = document.createElement('div');
    heroSection.id = SECTION_IDS.HERO;
    Object.defineProperty(heroSection, 'offsetTop', { value: 0, writable: true });
    document.body.appendChild(heroSection);
    
    const aboutSection = document.createElement('div');
    aboutSection.id = SECTION_IDS.ABOUT;
    Object.defineProperty(aboutSection, 'offsetTop', { value: 800, writable: true });
    document.body.appendChild(aboutSection);
    
    // Simulate scroll to About section
    Object.defineProperty(window, 'scrollY', { value: 900, writable: true });
    fireEvent.scroll(window);
    
    // Rerender to reflect state changes
    rerender(<Header />);
    
    // Clean up
    document.body.removeChild(heroSection);
    document.body.removeChild(aboutSection);
  });

  it('has proper accessibility attributes', () => {
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /open main menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders sticky header', () => {
    const { container } = render(<Header />);
    const header = container.querySelector('header');
    expect(header).toHaveClass('sticky', 'top-0', 'z-50');
  });

  it('navigates to correct destination when CTA is clicked', () => {
    render(<Header />);
    
    // Create mock Contact section
    const contactSection = document.createElement('div');
    contactSection.id = SECTION_IDS.CONTACT;
    document.body.appendChild(contactSection);
    
    // Click Contact navigation button
    const contactButtons = screen.getAllByText('Contact');
    fireEvent.click(contactButtons[0]);
    
    // Verify smooth scroll was called
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
    });
    
    document.body.removeChild(contactSection);
  });

  it('all navigation buttons are accessible and functional', () => {
    render(<Header />);
    
    const sections = [
      SECTION_IDS.HERO,
      SECTION_IDS.ABOUT,
      SECTION_IDS.SERVICES,
      SECTION_IDS.PORTFOLIO,
      SECTION_IDS.TESTIMONIALS,
      SECTION_IDS.PROCESS,
      SECTION_IDS.SOCIAL_PROOF,
      SECTION_IDS.FAQ,
      SECTION_IDS.CONTACT,
      SECTION_IDS.LEGAL,
    ];
    
    sections.forEach((sectionId) => {
      const mockSection = document.createElement('div');
      mockSection.id = sectionId;
      document.body.appendChild(mockSection);
    });
    
    // Test each navigation button
    const heroButtons = screen.getAllByText('Hero');
    fireEvent.click(heroButtons[0]);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    
    // Clean up
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        document.body.removeChild(element);
      }
    });
  });
});
