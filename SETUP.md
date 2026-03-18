# Project Setup Documentation

## Overview

This is a trust-focused freelancer website built with Next.js 14+, TypeScript, and Tailwind CSS. The project is configured for optimal performance, accessibility, and developer experience.

## Technology Stack

- **Framework**: Next.js 16.1.6 (React 19.2.3)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Code Quality**: ESLint 9, Prettier 3
- **Hosting**: Optimized for Vercel, Netlify, or AWS

## Project Structure

```
freelancer-website/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── layout.tsx       # Root layout with metadata
│   │   ├── page.tsx         # Home page
│   │   ├── globals.css      # Global styles with Tailwind
│   │   └── favicon.ico
│   ├── components/          # Reusable React components
│   ├── lib/                 # Utility functions and helpers
│   ├── types/               # TypeScript type definitions
│   └── styles/              # Additional CSS files
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── .prettierrc.json         # Prettier configuration
├── .prettierignore          # Prettier ignore rules
├── eslint.config.mjs        # ESLint configuration
├── next.config.ts           # Next.js configuration
├── postcss.config.mjs       # PostCSS configuration (Tailwind)
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment variables file:
   ```bash
   cp .env.example .env.local
   ```

3. Update `.env.local` with your configuration values

## Development

### Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Code Quality

**Linting:**
```bash
npm run lint
```

**Code Formatting:**
```bash
npm run format          # Format all files
npm run format:check    # Check formatting without changes
```

**Build:**
```bash
npm run build
npm start
```

## Configuration Details

### TypeScript

- **Strict Mode**: Enabled for type safety
- **Target**: ES2017 for broad browser compatibility
- **Path Aliases**: `@/*` maps to `src/*`
- **JSX**: React 17+ JSX transform

### Tailwind CSS

- **Version**: 4 with PostCSS integration
- **Features**: Responsive design, dark mode support
- **Configuration**: Defined in `globals.css` with `@import "tailwindcss"`

### ESLint

- **Config**: Next.js recommended + TypeScript support
- **Rules**: Core Web Vitals compliance
- **Ignores**: `.next/`, `out/`, `build/`, `next-env.d.ts`

### Prettier

- **Print Width**: 100 characters
- **Tab Width**: 2 spaces
- **Quotes**: Double quotes
- **Trailing Commas**: ES5 compatible
- **Arrow Parens**: Always included
- **Line Endings**: LF (Unix)

### Next.js

- **Image Optimization**: WebP and AVIF formats
- **Compression**: Enabled
- **React Strict Mode**: Enabled for development
- **Security**: X-Powered-By header removed

## Performance Optimization

The project is configured for optimal performance:

- **Image Optimization**: Automatic WebP/AVIF conversion
- **Code Splitting**: Automatic by Next.js
- **CSS Optimization**: Tailwind CSS purging unused styles
- **Bundle Analysis**: Ready for optimization

### Performance Targets

- Page Load Time: < 3 seconds
- Lighthouse Score: > 90
- Core Web Vitals:
  - LCP (Largest Contentful Paint): < 2.5s
  - FID (First Input Delay): < 100ms
  - CLS (Cumulative Layout Shift): < 0.1

## Accessibility

The project follows WCAG 2.1 AA standards:

- Semantic HTML structure
- Proper heading hierarchy
- Alt text for all images
- Keyboard navigation support
- Color contrast compliance
- Touch target sizing (44px minimum)

## SEO

- Meta tags configured in layout
- Open Graph support
- Robots meta tags
- Structured data ready (Schema.org)
- Sitemap generation ready

## Environment Variables

See `.env.example` for all available configuration options:

- `NEXT_PUBLIC_API_URL`: API endpoint
- `NEXT_PUBLIC_CALENDLY_URL`: Calendar booking URL
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp contact number
- `SENDGRID_API_KEY`: Email service API key
- `NEXT_PUBLIC_GA_ID`: Google Analytics ID
- `NEXT_PUBLIC_CMS_API_URL`: Headless CMS API URL
- `CMS_API_TOKEN`: CMS authentication token

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

The project can be deployed to any Node.js hosting platform:

```bash
npm run build
npm start
```

## Development Workflow

1. Create feature branches from `main`
2. Run `npm run lint` before committing
3. Run `npm run format` to auto-format code
4. Ensure all tests pass before pushing
5. Create pull requests for code review

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```

### TypeScript Errors

Clear the TypeScript cache:
```bash
rm -rf .next
npm run build
```

### Tailwind CSS Not Working

Ensure `globals.css` is imported in `layout.tsx` and contains:
```css
@import "tailwindcss";
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [ESLint Documentation](https://eslint.org/docs/)
- [Prettier Documentation](https://prettier.io/docs/)

## Next Steps

1. Review the requirements in `.kiro/specs/trust-focused-freelancer-website/requirements.md`
2. Check the design document in `.kiro/specs/trust-focused-freelancer-website/design.md`
3. Start implementing components following the task list in `.kiro/specs/trust-focused-freelancer-website/tasks.md`
4. Create components in `src/components/`
5. Define types in `src/types/`
6. Add utility functions in `src/lib/`
