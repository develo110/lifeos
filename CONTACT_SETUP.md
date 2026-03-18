# Contact Section Setup Guide

This guide explains how to configure the Contact section for your freelancer website.

## Environment Variables

The Contact section requires the following environment variables to be set:

### Required Variables

```bash
# Email Service Configuration
EMAIL_SERVICE=sendgrid          # or "resend"
EMAIL_API_KEY=your_api_key      # SendGrid or Resend API key
FROM_EMAIL=noreply@yourdomain.com
TO_EMAIL=contact@yourdomain.com

# Contact Information (displayed on the website)
NEXT_PUBLIC_CONTACT_EMAIL=contact@yourdomain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-username
```

### Optional Variables

```bash
# Feature Flags
NEXT_PUBLIC_ENABLE_CONTACT_FORM=true
NEXT_PUBLIC_ENABLE_CALENDAR_BOOKING=true
NEXT_PUBLIC_ENABLE_WHATSAPP=true
```

## Email Service Setup

### Option 1: SendGrid

1. Sign up for a SendGrid account at https://sendgrid.com
2. Create an API key with "Mail Send" permissions
3. Set up a verified sender identity
4. Set environment variables:
   ```bash
   EMAIL_SERVICE=sendgrid
   EMAIL_API_KEY=your_sendgrid_api_key
   FROM_EMAIL=noreply@yourdomain.com
   TO_EMAIL=contact@yourdomain.com
   ```

### Option 2: Resend

1. Sign up for a Resend account at https://resend.com
2. Create an API key
3. Add and verify your domain
4. Set environment variables:
   ```bash
   EMAIL_SERVICE=resend
   EMAIL_API_KEY=your_resend_api_key
   FROM_EMAIL=noreply@yourdomain.com
   TO_EMAIL=contact@yourdomain.com
   ```

## Contact Options Configuration

### WhatsApp Integration

1. Get your WhatsApp Business number
2. Set the environment variable:
   ```bash
   NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
   ```
3. The Contact component will automatically generate WhatsApp links with pre-filled messages

### Calendar Integration

1. Set up a Calendly account (or similar service)
2. Create a booking link
3. Set the environment variable:
   ```bash
   NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-username/consultation
   ```

## API Endpoint

The Contact section uses the `/api/contact` endpoint to handle form submissions:

- **Method**: POST
- **Content-Type**: application/json
- **Body**: `{ name: string, email: string, message: string }`

### Response Format

**Success (200)**:
```json
{
  "success": true,
  "message": "Form submitted successfully",
  "submittedAt": "2024-01-01T12:00:00.000Z"
}
```

**Error (400/500)**:
```json
{
  "error": "Error message",
  "details": ["Validation error details"]
}
```

## Features

### Form Validation

- **Name**: Required field
- **Email**: Required field with email format validation
- **Message**: Required field

### Contact Options

1. **Contact Form**: Sends email to your configured address
2. **WhatsApp**: Opens WhatsApp with pre-filled message
3. **Email Link**: Opens default email client
4. **Calendar Booking**: Opens Calendly (or configured service)

### Mobile Responsiveness

- Touch targets are at least 44px for accessibility
- Responsive grid layout (single column on mobile, two columns on desktop)
- Proper font sizes (16px minimum) for readability

### Conversion Tracking

The Contact component tracks the following conversion events:

- `form_submit`: When contact form is successfully submitted
- `whatsapp_click`: When WhatsApp button is clicked
- `calendar_book`: When calendar booking button is clicked

## Testing

To test the Contact section:

1. Set up environment variables in `.env.local`
2. Start the development server: `npm run dev`
3. Navigate to the Contact section
4. Test form submission, WhatsApp link, and calendar booking

## Troubleshooting

### Common Issues

1. **Form submission fails**: Check EMAIL_API_KEY and email service configuration
2. **WhatsApp link doesn't work**: Verify NEXT_PUBLIC_WHATSAPP_NUMBER format
3. **Calendar booking doesn't open**: Check NEXT_PUBLIC_CALENDLY_URL

### Error Messages

The Contact component displays user-friendly error messages for:

- Form validation errors
- Network connectivity issues
- Email service failures
- Invalid form data

## Security

- Form data is validated on both client and server side
- Email API keys are kept secure on the server side
- CORS headers are properly configured
- Input sanitization prevents XSS attacks

## Customization

You can customize the Contact section by:

1. Modifying the contact data in `src/app/page.tsx`
2. Updating styles in the Contact component
3. Adding additional contact methods
4. Customizing email templates in the API route