import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Testimonials } from './Testimonials';
import { Testimonial } from '@/types';

// Mock testimonials data
const mockTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'John Doe',
    clientTitle: 'CEO',
    clientCompany: 'Test Company',
    clientPhoto: {
      url: '/test-photo.jpg',
      alt: 'John Doe photo',
      width: 300,
      height: 300,
      format: 'jpg',
    },
    testimonialText: 'This is a test testimonial.',
    specificOutcomes: ['Outcome 1', 'Outcome 2'],
    rating: 5,
  },
  {
    id: 'test-2',
    clientName: 'Jane Smith',
    clientTitle: 'CTO',
    clientCompany: 'Another Company',
    clientPhoto: {
      url: '/test-photo-2.jpg',
      alt: 'Jane Smith photo',
      width: 300,
      height: 300,
      format: 'jpg',
    },
    testimonialText: 'Another test testimonial.',
    videoUrl: 'https://example.com/video',
    specificOutcomes: ['Outcome A', 'Outcome B'],
    rating: 4,
  },
];

describe('Testimonials Component', () => {
  it('renders testimonials section with correct heading', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    expect(screen.getByText('Client Success Stories')).toBeInTheDocument();
    expect(screen.getByText(/Don't just take our word for it/)).toBeInTheDocument();
  });

  it('displays client information correctly', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('CEO')).toBeInTheDocument();
    expect(screen.getByText('Test Company')).toBeInTheDocument();
    expect(screen.getByText('This is a test testimonial.')).toBeInTheDocument();
  });

  it('shows rating stars when rating is provided', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    // Should show 5 stars for the first testimonial
    const stars = screen.getAllByRole('img', { hidden: true });
    expect(stars.length).toBeGreaterThan(0);
  });

  it('displays specific outcomes when provided', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    expect(screen.getByText('Key Results Achieved')).toBeInTheDocument();
    expect(screen.getByText('Outcome 1')).toBeInTheDocument();
    expect(screen.getByText('Outcome 2')).toBeInTheDocument();
  });

  it('shows navigation controls when multiple testimonials exist', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    expect(screen.getByLabelText('Previous testimonial')).toBeInTheDocument();
    expect(screen.getByLabelText('Next testimonial')).toBeInTheDocument();
    expect(screen.getByLabelText('Go to testimonial 1')).toBeInTheDocument();
    expect(screen.getByLabelText('Go to testimonial 2')).toBeInTheDocument();
  });

  it('handles navigation between testimonials', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    // Initially shows first testimonial
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    
    // Click next button
    fireEvent.click(screen.getByLabelText('Next testimonial'));
    
    // Should show second testimonial
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  it('shows video play button when video URL is provided', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    // Navigate to second testimonial which has video
    fireEvent.click(screen.getByLabelText('Next testimonial'));
    
    expect(screen.getByLabelText('Play video testimonial')).toBeInTheDocument();
  });

  it('displays testimonial counter', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} />);
    
    expect(screen.getByText('1 of 2 testimonials')).toBeInTheDocument();
  });

  it('handles play/pause functionality', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} autoRotate={true} />);
    
    const playPauseButton = screen.getByLabelText('Pause auto-rotation');
    expect(playPauseButton).toBeInTheDocument();
    
    fireEvent.click(playPauseButton);
    
    expect(screen.getByLabelText('Start auto-rotation')).toBeInTheDocument();
  });

  it('calls onConversion when navigation buttons are clicked', () => {
    const mockOnConversion = jest.fn();
    render(
      <Testimonials 
        data={mockTestimonials} 
        isVisible={true} 
        onConversion={mockOnConversion}
      />
    );
    
    fireEvent.click(screen.getByLabelText('Next testimonial'));
    
    expect(mockOnConversion).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'cta_click',
        section: 'testimonials',
        metadata: expect.objectContaining({
          action: 'next_testimonial'
        })
      })
    );
  });

  it('renders nothing when no testimonials provided', () => {
    const { container } = render(<Testimonials data={[]} isVisible={true} />);
    
    expect(container.firstChild).toBeNull();
  });

  it('disables auto-rotation when autoRotate is false', () => {
    render(<Testimonials data={mockTestimonials} isVisible={true} autoRotate={false} />);
    
    expect(screen.getByLabelText('Start auto-rotation')).toBeInTheDocument();
  });
});