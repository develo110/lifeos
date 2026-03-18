import { render, screen } from '@testing-library/react';
import { Layout } from './Layout';

/**
 * Unit Tests for Layout Component
 * Tests layout wraps content correctly with Header and Footer
 * Requirements: 11.11
 */

describe('Layout Component', () => {
  it('renders header', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
  });

  it('renders footer', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('renders main element', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
  });

  it('passes contact info to footer', () => {
    render(
      <Layout contactEmail="test@example.com" whatsappNumber="+1234567890">
        <div>Test Content</div>
      </Layout>
    );
    
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
    expect(screen.getByText('+1234567890')).toBeInTheDocument();
  });

  it('passes company name to footer', () => {
    render(
      <Layout companyName="Test Company">
        <div>Test Content</div>
      </Layout>
    );
    
    expect(screen.getByText('Test Company')).toBeInTheDocument();
  });

  it('has proper flex layout for full height', () => {
    const { container } = render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const layoutDiv = container.firstChild;
    expect(layoutDiv).toHaveClass('flex', 'flex-col', 'min-h-screen');
  });

  it('main content grows to fill available space', () => {
    const { container } = render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    const main = container.querySelector('main');
    expect(main).toHaveClass('flex-grow');
  });

  it('renders multiple children', () => {
    render(
      <Layout>
        <div>Content 1</div>
        <div>Content 2</div>
        <div>Content 3</div>
      </Layout>
    );
    
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.getByText('Content 2')).toBeInTheDocument();
    expect(screen.getByText('Content 3')).toBeInTheDocument();
  });

  it('renders with default footer props when not provided', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    // Footer should still render with default values
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
  });
});
