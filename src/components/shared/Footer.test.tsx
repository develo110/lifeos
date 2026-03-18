import { render, screen, fireEvent } from '@testing-library/react';
import { Footer } from './Footer';
import { SECTION_IDS } from '@/lib/constants';

/**
 * Unit Tests for Footer Component
 * Tests footer displays contact information and legal links
 * Requirements: 11.12
 */

describe('Footer Component', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders footer with company name', () => {
    render(<Footer companyName="Test Company" />);
    expect(screen.getByText('Test Company')).toBeInTheDocument();
  });

  it('displays contact email when provided', () => {
    const testEmail = 'contact@example.com';
    render(<Footer contactEmail={testEmail} />);
    
    const emailLink = screen.getByText(testEmail);
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute('href', `mailto:${testEmail}`);
  });

  it('displays WhatsApp number when provided', () => {
    const whatsappNumber = '+1234567890';
    render(<Footer whatsappNumber={whatsappNumber} />);
    
    const whatsappLink = screen.getByText(whatsappNumber);
    expect(whatsappLink).toBeInTheDocument();
    expect(whatsappLink).toHaveAttribute('href', expect.stringContaining('wa.me'));
  });

  it('does not display contact email when not provided', () => {
    render(<Footer />);
    const emailLabel = screen.queryByText(/Email:/);
    expect(emailLabel).not.toBeInTheDocument();
  });

  it('does not display WhatsApp when not provided', () => {
    render(<Footer />);
    const whatsappLabel = screen.queryByText(/WhatsApp:/);
    expect(whatsappLabel).not.toBeInTheDocument();
  });

  it('renders quick links section', () => {
    render(<Footer />);
    expect(screen.getByText('Quick Links')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('renders legal links section', () => {
    render(<Footer />);
    expect(screen.getByText('Legal')).toBeInTheDocument();
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
    expect(screen.getByText('Terms of Service')).toBeInTheDocument();
    expect(screen.getByText('Refund Policy')).toBeInTheDocument();
  });

  it('renders get in touch section', () => {
    render(<Footer />);
    expect(screen.getByText('Get in Touch')).toBeInTheDocument();
  });

  it('displays current year in copyright', () => {
    render(<Footer companyName="Test Company" />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(currentYear.toString()))).toBeInTheDocument();
  });

  it('scrolls to section when footer link is clicked', () => {
    render(<Footer />);
    
    // Create mock element
    const mockElement = document.createElement('div');
    mockElement.id = SECTION_IDS.ABOUT;
    document.body.appendChild(mockElement);
    
    const aboutButton = screen.getByText('About');
    fireEvent.click(aboutButton);
    
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
    });
    
    document.body.removeChild(mockElement);
  });

  it('renders social media links', () => {
    render(<Footer />);
    const twitterLink = screen.getByLabelText('Twitter');
    const linkedinLink = screen.getByLabelText('LinkedIn');
    const githubLink = screen.getByLabelText('GitHub');
    
    expect(twitterLink).toBeInTheDocument();
    expect(linkedinLink).toBeInTheDocument();
    expect(githubLink).toBeInTheDocument();
  });

  it('has proper dark theme styling', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('bg-gray-900', 'text-gray-300');
  });

  it('renders all main section links', () => {
    render(<Footer />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Services')).toBeInTheDocument();
    expect(screen.getByText('Portfolio')).toBeInTheDocument();
    expect(screen.getByText('Testimonials')).toBeInTheDocument();
    expect(screen.getByText('FAQ')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });
});
