/**
 * Application Constants
 * Shared constants used throughout the application
 */

// Performance targets (Requirements 11.5, 11.6)
export const PERFORMANCE_TARGETS = {
  HERO_SECTION_LOAD_TIME: 2000, // 2 seconds
  PAGE_LOAD_TIME: 3000, // 3 seconds
  CORE_WEB_VITALS: {
    LCP: 2500, // Largest Contentful Paint (ms)
    FID: 100, // First Input Delay (ms)
    CLS: 0.1, // Cumulative Layout Shift (unitless)
  },
};

// Image optimization settings
export const IMAGE_OPTIMIZATION = {
  QUALITY: 80,
  FORMATS: ["webp", "avif"],
  MAX_WIDTH: 1920,
  THUMBNAIL_SIZE: 100,
  FULL_SIZE: 500,
};

// Responsive breakpoints
export const BREAKPOINTS = {
  MOBILE: 640,
  TABLET: 768,
  DESKTOP: 1024,
  WIDE: 1280,
  ULTRA_WIDE: 1920,
};

// Touch target size (accessibility requirement)
export const TOUCH_TARGET_SIZE = 44; // pixels

// Minimum font size for readability (accessibility requirement)
export const MIN_FONT_SIZE = 16; // pixels

// Color contrast ratio (accessibility requirement)
export const MIN_CONTRAST_RATIO = 4.5; // for normal text

// Animation durations
export const ANIMATION_DURATIONS = {
  FAST: 150, // ms
  NORMAL: 300, // ms
  SLOW: 500, // ms
};

// Cache durations
export const CACHE_DURATIONS = {
  STATIC_PAGES: 3600, // 1 hour
  DYNAMIC_CONTENT: 300, // 5 minutes
  IMAGES: 31536000, // 1 year
};

// Form validation patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s\-()]{10,}$/,
  URL: /^https?:\/\/.+/,
  WHATSAPP_NUMBER: /^\+?[\d\s\-()]{10,}$/,
};

// Error messages
export const ERROR_MESSAGES = {
  FORM_SUBMISSION_FAILED: "We couldn't send your message. Please try again or contact us directly.",
  CALENDAR_UNAVAILABLE: "Calendar booking is temporarily unavailable. Please use the contact form instead.",
  WHATSAPP_UNAVAILABLE: "WhatsApp button is temporarily unavailable. Please use email or the contact form.",
  NETWORK_ERROR: "Network error. Please check your connection and try again.",
  INVALID_EMAIL: "Please enter a valid email address.",
  INVALID_PHONE: "Please enter a valid phone number.",
  REQUIRED_FIELD: "This field is required.",
};

// Success messages
export const SUCCESS_MESSAGES = {
  FORM_SUBMITTED: "Thank you for your message! We'll get back to you soon.",
  CALENDAR_BOOKED: "Your consultation has been scheduled successfully.",
};

// Section IDs (for navigation and tracking)
export const SECTION_IDS = {
  HERO: "hero",
  ABOUT: "about",
  SERVICES: "services",
  PORTFOLIO: "portfolio",
  TESTIMONIALS: "testimonials",
  PROCESS: "process",
  SOCIAL_PROOF: "social-proof",
  FAQ: "faq",
  CONTACT: "contact",
  LEGAL: "legal",
};

// Conversion event types
export const CONVERSION_EVENTS = {
  CTA_CLICK: "cta_click",
  FORM_SUBMIT: "form_submit",
  CALENDAR_BOOK: "calendar_book",
  WHATSAPP_CLICK: "whatsapp_click",
};

// FAQ categories
export const FAQ_CATEGORIES = {
  PRICING: "pricing",
  TIMELINE: "timeline",
  SUPPORT: "support",
  PAYMENT: "payment",
  REVISIONS: "revisions",
  OTHER: "other",
};

// Legal document types
export const LEGAL_DOCUMENT_TYPES = {
  PRIVACY: "privacy",
  TERMS: "terms",
  REFUND: "refund",
  GST: "gst",
};

// Testimonial rotation settings
export const TESTIMONIAL_ROTATION = {
  DEFAULT_INTERVAL: 5000, // 5 seconds
  MIN_INTERVAL: 2000, // 2 seconds
  MAX_INTERVAL: 10000, // 10 seconds
};

// Portfolio project display settings
export const PORTFOLIO_SETTINGS = {
  MIN_PROJECTS: 4,
  MAX_PROJECTS: 8,
  PROJECTS_PER_PAGE: 6,
};

// Service display settings
export const SERVICE_SETTINGS = {
  MIN_SERVICES: 3,
  MAX_SERVICES: 5,
};

// Testimonial display settings
export const TESTIMONIAL_SETTINGS = {
  MIN_TESTIMONIALS: 5,
  MAX_TESTIMONIALS: 10,
};

// FAQ display settings
export const FAQ_SETTINGS = {
  MIN_FAQS: 8,
  MAX_FAQS: 12,
};

// Social proof settings
export const SOCIAL_PROOF_SETTINGS = {
  MIN_LOGOS: 3,
  MAX_LOGOS: 10,
};

// Process steps settings
export const PROCESS_SETTINGS = {
  MIN_STEPS: 5,
  MAX_STEPS: 6,
};
