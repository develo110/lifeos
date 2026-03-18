# Project Structure and Configuration

This document describes the project structure and configuration for the Trust-Focused Freelancer Website.

## Directory Structure

```
freelancer-website/
├── src/
│   ├── app/                    # Next.js app directory (pages and layouts)
│   ├── components/             # React components
│   │   ├── sections/          # Section components (Hero, About, Services, etc.)
│   │   ├── shared/            # Shared components (Header, Footer, Navigation)
│   │   └── ui/                # Reusable UI components
│   ├── lib/                    # Utility functions and helpers
│   │   ├── config.ts          # Application configuration
│   │   ├── constants.ts       # Application constants
│   │   └── utils.ts           # Utility functions
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts           # Core data models and interfaces
│   └── styles/                 # Global styles and Tailwind CSS
├── public/                     # Static assets (images, fonts, etc.)
├── .env.example               # Environment variables template
├── next.config.ts             # Next.js configuration
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── postcss.config.mjs         # PostCSS configuration
├── eslint.config.mjs          # ESLint configuration
└── .prettierrc.json           # Prettier configuration
```

## Configuration Files

### Environment Variables (.env.example)

The project uses environment variables for configuration. Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

**Required Variables:**
- `NEXT_PUBLIC_API_URL` - API endpoint URL
- `NEXT_PUBLIC_CALENDLY_URL` - Calendly booking URL
- `NEXT_PUBLIC_WHATSAPP_NUMBER` - WhatsApp contact number
- `SENDGRID_API_KEY` - SendGrid API key for email
- `SENDGRID_FROM_EMAIL` - Email address for sending messages
- `NEXT_PUBLIC_CONTACT_EMAIL` - Contact email address
- `NEXT_PUBLIC_GA_ID` - Google Analytics ID

**Optional Variables:**
- `NEXT_PUBLIC_CMS_API_URL` - CMS API URL (if using headless CMS)
- `CMS_API_TOKEN` - CMS API token
- `NEXT_PUBLIC_IMAGE_CDN_URL` - Image CDN URL
- `NEXT_PUBLIC_ENABLE_*` - Feature flags

### Next.js Configuration (next.config.ts)

The Next.js configuration includes:

**Image Optimization (Requirement 11.6):**
- WebP and AVIF format support
- Responsive image sizes
- Automatic image optimization
- Long-term caching for optimized images

**Performance Optimizations (Requirement 11.5, 11.6):**
- SWC minification for faster builds
- Compression enabled
- Cache headers for static and dynamic content
- Security headers (X-Content-Type-Options, X-Frame-Options, etc.)

**Performance Targets:**
- Hero section load time: < 2 seconds (Requirement 1.7)
- Page load time: < 3 seconds (Requirement 11.6)
- Core Web Vitals targets:
  - LCP (Largest Contentful Paint): < 2.5s
  - FID (First Input Delay): < 100ms
  - CLS (Cumulative Layout Shift): < 0.1

## Configuration Files

### src/lib/config.ts

Centralized configuration for the application:
- API endpoints
- Third-party service URLs and API keys
- Feature flags
- Performance settings
- Cache durations
- Validation patterns

### src/lib/constants.ts

Application-wide constants:
- Performance targets
- Image optimization settings
- Responsive breakpoints
- Accessibility requirements (touch target size, font size, contrast ratio)
- Animation durations
- Cache durations
- Error and success messages
- Section IDs and conversion events
- Display settings for various sections

### src/types/index.ts

TypeScript type definitions for:
- Data models (Hero, About, Services, Portfolio, etc.)
- Component props
- Form submissions
- Conversion events
- Website content structure

### src/lib/utils.ts

Utility functions for:
- Email and phone validation
- WhatsApp URL generation
- Date and number formatting
- Text manipulation (truncate, slug generation)
- Performance utilities (debounce, throttle)
- DOM utilities (scroll, viewport detection)
- Object utilities (deep clone, merge)

## Performance Configuration

### Image Optimization

- **Formats:** WebP and AVIF with fallbacks
- **Quality:** 80% (balanced between quality and file size)
- **Max Width:** 1920px
- **Thumbnail Size:** < 100KB
- **Full Size:** < 500KB
- **Cache:** 1 year for optimized images

### Cache Strategy

- **Static Pages:** 1 hour
- **Dynamic Content:** 5 minutes
- **Images:** 1 year

### Performance Budgets

- **Hero Section:** < 2 seconds (Requirement 1.7)
- **Page Load:** < 3 seconds (Requirement 11.6)
- **Core Web Vitals:**
  - LCP: < 2.5s
  - FID: < 100ms
  - CLS: < 0.1

## Accessibility Configuration

- **Touch Target Size:** 44px minimum (Requirement 11.7)
- **Minimum Font Size:** 16px (Requirement 11.7)
- **Color Contrast Ratio:** 4.5:1 minimum (WCAG AA)
- **Alt Text:** Required for all images (Requirement 11.2)
- **Keyboard Navigation:** Supported throughout
- **Screen Reader Support:** Semantic HTML and ARIA labels

## Website Sections

The website consists of 10 main sections:

1. **Hero** - Immediate trust and clarity
2. **About** - Personal connection and credibility
3. **Services** - Clear problem-solution mapping
4. **Portfolio** - Real results and social proof
5. **Testimonials** - Client validation and outcomes
6. **Process** - Transparency and clear workflow
7. **Social Proof** - Credibility through numbers and logos
8. **FAQ** - Transparency and objection handling
9. **Contact** - Multiple conversion paths
10. **Legal** - Transparency and compliance

## Feature Flags

Feature flags allow enabling/disabling features without code changes:

- `NEXT_PUBLIC_ENABLE_CONTACT_FORM` - Enable contact form
- `NEXT_PUBLIC_ENABLE_CALENDAR_BOOKING` - Enable calendar booking
- `NEXT_PUBLIC_ENABLE_WHATSAPP` - Enable WhatsApp integration
- `NEXT_PUBLIC_ENABLE_ANALYTICS` - Enable analytics tracking

## Development

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Build for Production

```bash
npm run build
npm start
```

### Linting and Formatting

```bash
npm run lint
npm run format
```

## Requirements Mapping

This configuration addresses the following requirements:

- **Requirement 11.5:** Website responds quickly with no noticeable lag
- **Requirement 11.6:** Website loads all content within 3 seconds
- **Requirement 11.7:** Website is fully responsive and easy to navigate on mobile
- **Requirement 1.7:** Hero section loads within 2 seconds

## Next Steps

1. Create section components in `src/components/sections/`
2. Create shared components (Header, Footer, Navigation) in `src/components/shared/`
3. Create reusable UI components in `src/components/ui/`
4. Set up content management (CMS or JSON files)
5. Implement API endpoints for contact form and other services
6. Add analytics tracking
7. Set up performance monitoring
