import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { WebVitalsTracker } from "@/components/shared/WebVitalsTracker";
import { GoogleAnalytics } from "@/components/shared/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ANISUR SHAHIN - Expert Web Developer & Digital Solutions",
  description:
    "Professional web developer specializing in React, Next.js, and modern web technologies. 8+ years experience helping businesses build scalable digital solutions. View portfolio and client testimonials.",
  keywords: [
    "web developer",
    "React developer",
    "Next.js expert",
    "freelancer",
    "web development services",
    "portfolio",
    "testimonials",
    "consultation",
    "digital solutions",
    "full-stack developer",
    "TypeScript",
    "JavaScript",
    "responsive design",
    "e-commerce development",
    "SaaS development"
  ],
  authors: [{ name: "ANISUR SHAHIN", url: "https://example.com" }],
  creator: "ANISUR SHAHIN",
  publisher: "ANISUR SHAHIN Web Development Services",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://example.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://example.com",
    title: "ANISUR SHAHIN - Expert Web Developer & Digital Solutions",
    description:
      "Professional web developer specializing in React, Next.js, and modern web technologies. 8+ years experience helping businesses build scalable digital solutions.",
    siteName: "ANISUR SHAHIN Web Development",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ANISUR SHAHIN - Web Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ANISUR SHAHIN - Expert Web Developer & Digital Solutions",
    description:
      "Professional web developer specializing in React, Next.js, and modern web technologies. 8+ years experience helping businesses build scalable digital solutions.",
    creator: "@sarahdev",
    images: ["/assets/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <WebVitalsTracker />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}

