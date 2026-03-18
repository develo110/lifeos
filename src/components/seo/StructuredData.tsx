/**
 * Structured Data Component
 * Implements Schema.org structured data for SEO
 * Requirements: 11.1
 */

interface StructuredDataProps {
  type: 'person' | 'organization' | 'service' | 'review' | 'breadcrumb';
  data: any;
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const generateStructuredData = () => {
    switch (type) {
      case 'person':
        return {
          "@context": "https://schema.org",
          "@type": "Person",
          "name": data.name,
          "jobTitle": data.jobTitle,
          "description": data.description,
          "url": data.url,
          "image": data.image,
          "email": data.email,
          "telephone": data.telephone,
          "address": {
            "@type": "PostalAddress",
            "addressCountry": data.address?.country,
            "addressRegion": data.address?.region,
            "addressLocality": data.address?.locality
          },
          "sameAs": data.sameAs || [],
          "knowsAbout": data.skills || [],
          "alumniOf": data.education || [],
          "worksFor": {
            "@type": "Organization",
            "name": data.organization?.name,
            "url": data.organization?.url
          }
        };

      case 'organization':
        return {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": data.name,
          "description": data.description,
          "url": data.url,
          "logo": data.logo,
          "image": data.image,
          "email": data.email,
          "telephone": data.telephone,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": data.address?.street,
            "addressLocality": data.address?.locality,
            "addressRegion": data.address?.region,
            "postalCode": data.address?.postalCode,
            "addressCountry": data.address?.country
          },
          "sameAs": data.sameAs || [],
          "foundingDate": data.foundingDate,
          "founder": {
            "@type": "Person",
            "name": data.founder?.name
          },
          "numberOfEmployees": data.numberOfEmployees,
          "areaServed": data.areaServed || "Worldwide"
        };

      case 'service':
        return {
          "@context": "https://schema.org",
          "@type": "Service",
          "name": data.name,
          "description": data.description,
          "provider": {
            "@type": "Person",
            "name": data.provider?.name,
            "url": data.provider?.url
          },
          "areaServed": data.areaServed || "Worldwide",
          "serviceType": data.serviceType,
          "category": data.category,
          "offers": {
            "@type": "Offer",
            "price": data.price,
            "priceCurrency": data.priceCurrency || "USD",
            "availability": "https://schema.org/InStock"
          }
        };

      case 'review':
        return {
          "@context": "https://schema.org",
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": data.rating,
            "bestRating": "5"
          },
          "author": {
            "@type": "Person",
            "name": data.author?.name
          },
          "reviewBody": data.reviewBody,
          "datePublished": data.datePublished,
          "itemReviewed": {
            "@type": "Service",
            "name": data.itemReviewed?.name,
            "provider": {
              "@type": "Person",
              "name": data.itemReviewed?.provider
            }
          }
        };

      case 'breadcrumb':
        return {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": data.items.map((item: any, index: number) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.url
          }))
        };

      default:
        return null;
    }
  };

  const structuredData = generateStructuredData();

  if (!structuredData) {
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData)
      }}
    />
  );
}

// Predefined structured data for the website
export const websiteStructuredData = {
  person: {
    name: "ANISUR SHAHIN",
    jobTitle: "Senior Web Developer & Digital Solutions Expert",
    description: "Professional web developer with 8+ years of experience specializing in React, Next.js, and modern web technologies. Helping businesses build scalable digital solutions.",
    url: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?cs=srgb&dl=pexels-simon-robben-55958-614810.jpg&fm=jpg",
    image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?cs=srgb&dl=pexels-simon-robben-55958-614810.jpg&fm=jpg",
    email: "sarah@example.com",
    telephone: "+1234567890",
    address: {
      country: "US",
      region: "California",
      locality: "San Francisco"
    },
    sameAs: [
      "https://linkedin.com/in/sarah-johnson-dev",
      "https://twitter.com/sarahdev",
      "https://github.com/sarah-johnson"
    ],
    skills: [
      "React Development",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Web Development",
      "Full-Stack Development",
      "E-commerce Development",
      "SaaS Development"
    ],
    organization: {
      name: "ANISUR SHAHIN Web Development Services",
      url: "https://example.com"
    }
  },

  organization: {
    name: "ANISUR SHAHIN Web Development Services",
    description: "Professional web development services specializing in React, Next.js, and modern web technologies. Building scalable digital solutions for businesses worldwide.",
    url: "https://example.com",
    logo: "https://example.com/assets/logo.png",
    image: "https://example.com/assets/og-image.jpg",
    email: "sarah@example.com",
    telephone: "+1234567890",
    address: {
      street: "123 Tech Street",
      locality: "San Francisco",
      region: "CA",
      postalCode: "94102",
      country: "US"
    },
    sameAs: [
      "https://linkedin.com/in/sarah-johnson-dev",
      "https://twitter.com/sarahdev",
      "https://github.com/sarah-johnson"
    ],
    foundingDate: "2016-01-01",
    founder: {
      name: "ANISUR SHAHIN"
    },
    numberOfEmployees: "1-10",
    areaServed: "Worldwide"
  },

  services: [
    {
      name: "Web Development Services",
      description: "Custom web development using React, Next.js, and modern technologies",
      provider: {
        name: "ANISUR SHAHIN",
        url: "https://example.com"
      },
      serviceType: "Web Development",
      category: "Technology Services",
      price: "Contact for pricing",
      priceCurrency: "USD"
    },
    {
      name: "E-commerce Development",
      description: "Custom e-commerce solutions with modern payment integration",
      provider: {
        name: "ANISUR SHAHIN",
        url: "https://example.com"
      },
      serviceType: "E-commerce Development",
      category: "Technology Services",
      price: "Contact for pricing",
      priceCurrency: "USD"
    },
    {
      name: "SaaS Development",
      description: "Scalable SaaS applications with modern architecture",
      provider: {
        name: "ANISUR SHAHIN",
        url: "https://example.com"
      },
      serviceType: "SaaS Development",
      category: "Technology Services",
      price: "Contact for pricing",
      priceCurrency: "USD"
    }
  ]
};
