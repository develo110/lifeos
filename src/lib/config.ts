/**
 * Application Configuration
 * Centralized configuration for API endpoints, third-party services, and feature flags
 */

export const config = {
  // API Configuration
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  },

  // Third-party Services
  services: {
    // Calendar Integration (Calendly)
    calendly: {
      url: process.env.NEXT_PUBLIC_CALENDLY_URL || "",
      enabled: process.env.NEXT_PUBLIC_ENABLE_CALENDAR_BOOKING === "true",
    },

    // WhatsApp Integration
    whatsapp: {
      number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
      enabled: process.env.NEXT_PUBLIC_ENABLE_WHATSAPP === "true",
    },

    // Email Service
    email: {
      sendgridApiKey: process.env.SENDGRID_API_KEY || "",
      fromEmail: process.env.SENDGRID_FROM_EMAIL || "",
      contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    },

    // Analytics
    analytics: {
      gaId: process.env.NEXT_PUBLIC_GA_ID || "",
      enabled: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
    },

    // CMS Integration
    cms: {
      apiUrl: process.env.NEXT_PUBLIC_CMS_API_URL || "",
      apiToken: process.env.CMS_API_TOKEN || "",
    },

    // Image CDN
    imageCdn: {
      url: process.env.NEXT_PUBLIC_IMAGE_CDN_URL || "",
    },
  },

  // Feature Flags
  features: {
    contactForm: process.env.NEXT_PUBLIC_ENABLE_CONTACT_FORM === "true",
    calendarBooking: process.env.NEXT_PUBLIC_ENABLE_CALENDAR_BOOKING === "true",
    whatsapp: process.env.NEXT_PUBLIC_ENABLE_WHATSAPP === "true",
  },

  // Performance Configuration
  performance: {
    // Image optimization settings
    images: {
      maxWidth: 1920,
      quality: 80,
      formats: ["webp", "avif"],
    },

    // Cache settings
    cache: {
      staticPages: 3600, // 1 hour
      dynamicContent: 300, // 5 minutes
      images: 31536000, // 1 year
    },

    // Performance budgets
    budgets: {
      heroSectionLoadTime: 2000, // 2 seconds (Requirement 1.7)
      pageLoadTime: 3000, // 3 seconds (Requirement 11.6)
      coreWebVitals: {
        lcp: 2500, // Largest Contentful Paint
        fid: 100, // First Input Delay
        cls: 0.1, // Cumulative Layout Shift
      },
    },
  },

  // Website Sections (for navigation and structure)
  sections: [
    { id: "hero", label: "Home", path: "#hero" },
    { id: "about", label: "About", path: "#about" },
    { id: "services", label: "Services", path: "#services" },
    { id: "portfolio", label: "Portfolio", path: "#portfolio" },
    { id: "testimonials", label: "Testimonials", path: "#testimonials" },
    { id: "process", label: "Process", path: "#process" },
    { id: "social-proof", label: "Social Proof", path: "#social-proof" },
    { id: "faq", label: "FAQ", path: "#faq" },
    { id: "contact", label: "Contact", path: "#contact" },
    { id: "legal", label: "Legal", path: "#legal" },
  ],

  // Validation Rules
  validation: {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^\+?[\d\s\-()]{10,}$/,
    url: /^https?:\/\/.+/,
  },

  // Conversion Events (for analytics tracking)
  conversionEvents: {
    ctaClick: "cta_click",
    formSubmit: "form_submit",
    calendarBook: "calendar_book",
    whatsappClick: "whatsapp_click",
  },
};

export type Config = typeof config;
