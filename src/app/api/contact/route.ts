import { NextRequest, NextResponse } from 'next/server';
import { ContactFormSubmission } from '@/types';
import { VALIDATION_PATTERNS, ERROR_MESSAGES } from '@/lib/constants';

/**
 * Contact Form API Route
 * Handles form submissions and sends email notifications
 * Requirements: 9.4, 9.5
 */

// Email service configuration (using environment variables)
const EMAIL_CONFIG = {
  service: process.env.EMAIL_SERVICE || 'sendgrid', // 'sendgrid' or 'resend'
  apiKey: process.env.EMAIL_API_KEY,
  fromEmail: process.env.FROM_EMAIL,
  toEmail: process.env.TO_EMAIL,
};

// Validate form data
function validateFormData(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.name || typeof data.name !== 'string' || !data.name.trim()) {
    errors.push('Name is required');
  }

  if (!data.email || typeof data.email !== 'string' || !data.email.trim()) {
    errors.push('Email is required');
  } else if (!VALIDATION_PATTERNS.EMAIL.test(data.email)) {
    errors.push('Invalid email format');
  }

  if (!data.message || typeof data.message !== 'string' || !data.message.trim()) {
    errors.push('Message is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// Send email using SendGrid
async function sendEmailWithSendGrid(submission: ContactFormSubmission) {
  if (!EMAIL_CONFIG.apiKey) {
    throw new Error('SendGrid API key not configured');
  }

  const emailData = {
    personalizations: [
      {
        to: [{ email: EMAIL_CONFIG.toEmail }],
        subject: `New Contact Form Submission from ${submission.name}`,
      },
    ],
    from: { email: EMAIL_CONFIG.fromEmail },
    content: [
      {
        type: 'text/html',
        value: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${submission.name}</p>
          <p><strong>Email:</strong> ${submission.email}</p>
          <p><strong>Submitted:</strong> ${submission.submittedAt.toLocaleString()}</p>
          <h3>Message:</h3>
          <p>${submission.message.replace(/\n/g, '<br>')}</p>
        `,
      },
    ],
  };

  const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${EMAIL_CONFIG.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(emailData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`SendGrid API error: ${response.status} - ${errorText}`);
  }
}

// Send email using Resend
async function sendEmailWithResend(submission: ContactFormSubmission) {
  if (!EMAIL_CONFIG.apiKey) {
    throw new Error('Resend API key not configured');
  }

  const emailData = {
    from: EMAIL_CONFIG.fromEmail,
    to: [EMAIL_CONFIG.toEmail],
    subject: `New Contact Form Submission from ${submission.name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${submission.name}</p>
      <p><strong>Email:</strong> ${submission.email}</p>
      <p><strong>Submitted:</strong> ${submission.submittedAt.toLocaleString()}</p>
      <h3>Message:</h3>
      <p>${submission.message.replace(/\n/g, '<br>')}</p>
    `,
  };

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${EMAIL_CONFIG.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(emailData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend API error: ${response.status} - ${errorText}`);
  }
}

// Send confirmation email to user
async function sendConfirmationEmail(submission: ContactFormSubmission) {
  const emailData = EMAIL_CONFIG.service === 'sendgrid' ? {
    personalizations: [
      {
        to: [{ email: submission.email }],
        subject: 'Thank you for contacting us!',
      },
    ],
    from: { email: EMAIL_CONFIG.fromEmail },
    content: [
      {
        type: 'text/html',
        value: `
          <h2>Thank you for your message, ${submission.name}!</h2>
          <p>We've received your message and will get back to you soon.</p>
          <p>Here's a copy of what you sent:</p>
          <blockquote style="border-left: 4px solid #e5e7eb; padding-left: 16px; margin: 16px 0; color: #6b7280;">
            ${submission.message.replace(/\n/g, '<br>')}
          </blockquote>
          <p>Best regards,<br>The Team</p>
        `,
      },
    ],
  } : {
    from: EMAIL_CONFIG.fromEmail,
    to: [submission.email],
    subject: 'Thank you for contacting us!',
    html: `
      <h2>Thank you for your message, ${submission.name}!</h2>
      <p>We've received your message and will get back to you soon.</p>
      <p>Here's a copy of what you sent:</p>
      <blockquote style="border-left: 4px solid #e5e7eb; padding-left: 16px; margin: 16px 0; color: #6b7280;">
        ${submission.message.replace(/\n/g, '<br>')}
      </blockquote>
      <p>Best regards,<br>The Team</p>
    `,
  };

  const apiUrl = EMAIL_CONFIG.service === 'sendgrid' 
    ? 'https://api.sendgrid.com/v3/mail/send'
    : 'https://api.resend.com/emails';

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${EMAIL_CONFIG.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(emailData),
  });

  if (!response.ok) {
    console.error('Failed to send confirmation email:', await response.text());
    // Don't throw error for confirmation email failure
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate form data
    const validation = validateFormData(body);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.errors },
        { status: 400 }
      );
    }

    // Create submission object
    const submission: ContactFormSubmission = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      message: body.message.trim(),
      submittedAt: new Date(),
    };

    // Check if email service is configured
    if (!EMAIL_CONFIG.apiKey || !EMAIL_CONFIG.fromEmail || !EMAIL_CONFIG.toEmail) {
      console.error('Email service not properly configured');
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      );
    }

    // Send notification email to freelancer/agency
    try {
      if (EMAIL_CONFIG.service === 'sendgrid') {
        await sendEmailWithSendGrid(submission);
      } else {
        await sendEmailWithResend(submission);
      }
    } catch (emailError) {
      console.error('Failed to send notification email:', emailError);
      return NextResponse.json(
        { error: 'Failed to send email notification' },
        { status: 500 }
      );
    }

    // Send confirmation email to user (non-blocking)
    sendConfirmationEmail(submission).catch(error => {
      console.error('Failed to send confirmation email:', error);
    });

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Form submitted successfully',
        submittedAt: submission.submittedAt.toISOString(),
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}