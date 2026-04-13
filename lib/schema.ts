import { APP_INFO, SITE_INFO } from "@/data/app";

// ─── SoftwareApplication + AggregateRating + Review snippet ───────────────────
export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: APP_INFO.name,
    operatingSystem: "Android 4.0+",
    applicationCategory: "GameApplication",
    url: SITE_INFO.url,
    downloadUrl: `${SITE_INFO.url}/download`,
    softwareVersion: APP_INFO.version,
    fileSize: APP_INFO.size,
    description: SITE_INFO.description,
    inLanguage: ["en", "ur"],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: APP_INFO.rating,
      ratingCount: APP_INFO.ratingCount,
      reviewCount: APP_INFO.ratingCount,
      bestRating: "5",
      worstRating: "1",
    },
    review: [
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: { "@type": "Person", name: "Ahmed Khan" },
        reviewBody:
          "Royal X Casino is one of the best online earning apps in Pakistan. Easypaisa and JazzCash withdrawals work perfectly and the games are very engaging.",
      },
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        author: { "@type": "Person", name: "Sana Malik" },
        reviewBody:
          "I love the daily bonuses and the wide range of games. Teen Patti and Dragon Tiger are my favourites. Safe and easy to withdraw via JazzCash.",
      },
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "4",
          bestRating: "5",
        },
        author: { "@type": "Person", name: "Bilal Hussain" },
        reviewBody:
          "Great app with fast transactions and a simple interface. The referral bonus system is also very good for earning extra income.",
      },
    ],
  };
}

// ─── Organization ──────────────────────────────────────────────────────────────
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: APP_INFO.name,
    url: SITE_INFO.url,
    logo: `${SITE_INFO.url}/logo.png`,
    sameAs: Object.values(APP_INFO.socialMedia).filter((v) => v !== "#"),
  };
}

// ─── WebSite with SearchAction (enables Google Sitelinks Search Box) ──────────
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: APP_INFO.name,
    url: SITE_INFO.url,
    description: SITE_INFO.description,
    inLanguage: ["en-PK", "ur"],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_INFO.url}/faq?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// ─── FAQPage ───────────────────────────────────────────────────────────────────
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// ─── HowTo (fully spec-compliant with tool + supply fields) ───────────────────
export function howToSchema(guide: {
  title: string;
  description: string;
  steps: { title: string; description: string }[];
  tools?: string[];
  supply?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.title,
    description: guide.description,
    ...(guide.tools && guide.tools.length > 0
      ? {
          tool: guide.tools.map((t) => ({
            "@type": "HowToTool",
            name: t,
          })),
        }
      : {}),
    ...(guide.supply && guide.supply.length > 0
      ? {
          supply: guide.supply.map((s) => ({
            "@type": "HowToSupply",
            name: s,
          })),
        }
      : {}),
    step: guide.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.description,
      url: `${SITE_INFO.url}/how-to/${guide.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}#step-${i + 1}`,
    })),
    totalTime: "PT5M",
  };
}

// ─── BreadcrumbList ────────────────────────────────────────────────────────────
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// ─── Article ───────────────────────────────────────────────────────────────────
export function articleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: article.url,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      "@type": "Organization",
      name: APP_INFO.name,
      url: SITE_INFO.url,
    },
    publisher: {
      "@type": "Organization",
      name: APP_INFO.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_INFO.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url,
    },
  };
}
