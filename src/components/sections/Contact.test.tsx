import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Contact } from './Contact';
import { ContactInfo } from '@/types';
import { TOUCH_TARGET_SIZE } from '@/lib/constants';

/**
 * Contact Section Component Tests
 * Tests form validation, mobile responsiveness, and contact options
 * Requirements: 9.1, 9.2, 9.3, 9.12, 11.7
 */

const mockContactData: ContactInfo = {
  email: 'contact@example.com',
  whatsappNumber: '+1234567890',
  calendlyUrl: 'https://calendly.com/example',
  responseTimeExpectation: 'Within 24 hours',
};

const mockProps = {
  data: mockContactData,
  isVisible: true,
  onConversion: jest.fn(),
  onFormSubmit: jest.fn(),
};

// Mock fetch for API calls
global.fetch = jest.fn();

describe('Contact Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ success: true }),
    });
  });

  it('renders contact form with all required fields', () => {
    render(<Contact {...mockProps} />);
    
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('validates required fields and shows error messages', async () => {
    render(<Contact {...mockProps} />);
    
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/this field is required/i)).toBeInTheDocument();
    });
  });

  it('validates email format', async () => {
    render(<Contact {...mockProps} />);
    
    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    render(<Contact {...mockProps} />);
    
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Test message' } });
    
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          message: 'Test message',
        }),
      });
    });
  });

  it('displays contact options with proper information', () => {
    render(<Contact {...mockProps} />);
    
    expect(screen.getByText(/whatsapp/i)).toBeInTheDocument();
    expect(screen.getByText(mockContactData.whatsappNumber)).toBeInTheDocument();
    expect(screen.getByText(mockContactData.email)).toBeInTheDocument();
    expect(screen.getByText(/book a call/i)).toBeInTheDocument();
    expect(screen.getByText(mockContactData.responseTimeExpectation)).toBeInTheDocument();
  });

  it('has proper touch targets for mobile accessibility', () => {
    render(<Contact {...mockProps} />);
    
    const buttons = screen.getAllByRole('button');
    const links = screen.getAllByRole('link');
    
    [...buttons, ...links].forEach(element => {
      const styles = window.getComputedStyle(element);
      const minHeight = parseInt(styles.minHeight);
      expect(minHeight).toBeGreaterThanOrEqual(TOUCH_TARGET_SIZE);
    });
  });

  it('handles WhatsApp button click', () => {
    // Mock window.open
    const mockOpen = jest.fn();
    Object.defineProperty(window, 'open', { value: mockOpen });

    render(<Contact {...mockProps} />);
    
    const whatsappButton = screen.getByText(/message on whatsapp/i);
    fireEvent.click(whatsappButton);

    expect(mockOpen).toHaveBeenCalledWith(
      expect.stringContaining('wa.me'),
      '_blank'
    );
    expect(mockProps.onConversion).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'whatsapp_click',
        section: 'contact',
      })
    );
  });

  it('handles calendar booking click', () => {
    // Mock window.open
    const mockOpen = jest.fn();
    Object.defineProperty(window, 'open', { value: mockOpen });

    render(<Contact {...mockProps} />);
    
    const calendarButton = screen.getByText(/book free consultation/i);
    fireEvent.click(calendarButton);

    expect(mockOpen).toHaveBeenCalledWith(mockContactData.calendlyUrl, '_blank');
    expect(mockProps.onConversion).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'calendar_book',
        section: 'contact',
      })
    );
  });

  it('clears errors when user starts typing', async () => {
    render(<Contact {...mockProps} />);
    
    // Trigger validation error
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/this field is required/i)).toBeInTheDocument();
    });

    // Start typing in name field
    const nameInput = screen.getByLabelText(/name/i);
    fireEvent.change(nameInput, { target: { value: 'J' } });

    // Error should be cleared for name field
    await waitFor(() => {
      const nameErrors = screen.queryAllByText(/this field is required/i);
      expect(nameErrors.length).toBeLessThan(3); // Should be fewer errors now
    });
  });

  it('shows success message after successful submission', async () => {
    render(<Contact {...mockProps} />);
    
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Test message' } });
    
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/thank you for your message/i)).toBeInTheDocument();
    });
  });

  it('shows error message when submission fails', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ error: 'Server error' }),
    });

    render(<Contact {...mockProps} />);
    
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Test message' } });
    
    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/we couldn't send your message/i)).toBeInTheDocument();
    });
  });
});