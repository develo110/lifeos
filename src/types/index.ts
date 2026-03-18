/**
 * TypeScript Type Definitions
 * Core data models and interfaces for the website
 */

// Image Asset
export interface ImageAsset {
  url: string;
  alt: string;
  width: number;
  height: number;
  format?: "jpg" | "png" | "webp" | "avif" | "svg";
}

// Hero Section
export interface HeroSection {
  headline: string;
  subheading: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: ImageAsset;
  videoUrl?: string;
}

// Team Member
export interface TeamMember {
  name: string;
  role: string;
  photo: ImageAsset;
  bio: string;
}

// About Section
export interface AboutSection {
  founderName: string;
  founderPhoto: ImageAsset;
  personalStory: string;
  experience: string[];
  mission: string;
  coreValues: string[];
  teamMembers: TeamMember[];
}

// Service
export interface Service {
  id: string;
  title: string;
  description: string;
  problemsSolved: string[];
  targetAudience: string;
  outcomes: string[];
  pricing?: string;
  icon?: ImageAsset;
}

// Project Result
export interface ProjectResult {
  metric: string;
  value: string;
  description: string;
}

// Portfolio Project
export interface PortfolioProject {
  id: string;
  clientName: string;
  clientLogo?: ImageAsset;
  problem: string;
  solution: string;
  results: ProjectResult[];
  projectImage: ImageAsset;
  caseStudyUrl?: string;
}

// Testimonial
export interface Testimonial {
  id: string;
  clientName: string;
  clientTitle: string;
  clientCompany: string;
  clientPhoto: ImageAsset;
  testimonialText: string;
  videoUrl?: string;
  specificOutcomes: string[];
  rating?: number;
}

// Process Step
export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  timeline: string;
  clientResponsibilities: string[];
  deliverables: string[];
  icon?: ImageAsset;
}

// Statistic
export interface Statistic {
  number: string;
  label: string;
  description?: string;
}

// Social Media Link
export interface SocialMediaLink {
  platform: string;
  url: string;
  followerCount?: number;
}

// Social Proof
export interface SocialProof {
  clientLogos: ImageAsset[];
  statistics: Statistic[];
  socialMediaLinks: SocialMediaLink[];
}

// FAQ Item
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "pricing" | "timeline" | "support" | "payment" | "revisions" | "other";
  relatedLink?: string;
}

// Contact Info
export interface ContactInfo {
  email: string;
  whatsappNumber: string;
  calendlyUrl: string;
  responseTimeExpectation: string;
}

// Contact Form Submission
export interface ContactFormSubmission {
  name: string;
  email: string;
  message: string;
  submittedAt: Date;
}

// Legal Document
export interface LegalDocument {
  id: string;
  type: "privacy" | "terms" | "refund" | "gst";
  title: string;
  content: string;
  lastUpdated: Date;
}

// Conversion Event
export interface ConversionEvent {
  type: "cta_click" | "form_submit" | "calendar_book" | "whatsapp_click";
  section: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// Section Props Base
export interface SectionProps {
  data: any;
  isVisible: boolean;
  onConversion?: (event: ConversionEvent) => void;
}

// Hero Component Props
export interface HeroProps extends SectionProps {
  data: HeroSection;
}

// About Component Props
export interface AboutProps extends SectionProps {
  data: AboutSection;
}

// Services Component Props
export interface ServicesProps extends SectionProps {
  data: Service[];
}

// Portfolio Component Props
export interface PortfolioProps extends SectionProps {
  data: PortfolioProject[];
  onProjectClick?: (projectId: string) => void;
}

// Testimonials Component Props
export interface TestimonialsProps extends SectionProps {
  data: Testimonial[];
  autoRotate?: boolean;
  rotationInterval?: number;
}

// Process Component Props
export interface ProcessProps extends SectionProps {
  data: ProcessStep[];
}

// Social Proof Component Props
export interface SocialProofProps extends SectionProps {
  data: SocialProof;
}

// FAQ Component Props
export interface FAQProps extends SectionProps {
  data: FAQItem[];
  expandedByDefault?: string[];
}

// Contact Component Props
export interface ContactProps extends SectionProps {
  data: ContactInfo;
  onFormSubmit?: (submission: ContactFormSubmission) => void;
}

// Legal Component Props
export interface LegalProps extends SectionProps {
  data: LegalDocument[];
}

// Website Content (root data structure)
export interface WebsiteContent {
  hero: HeroSection;
  about: AboutSection;
  services: Service[];
  portfolio: PortfolioProject[];
  testimonials: Testimonial[];
  process: ProcessStep[];
  socialProof: SocialProof;
  faq: FAQItem[];
  contact: ContactInfo;
  legal: LegalDocument[];
}
