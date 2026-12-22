import { faqs } from "@/components/faq-data";
import { SERVICE_DETAILS } from "@/components/service-details-data";

/**
 * Server-rendered SEO for every route.
 *
 * Each route calls `pageHead("/path")` in its `head()` so the title, meta
 * description, canonical link, Open Graph tags and JSON-LD are present in the
 * HTML that Googlebot and AI crawlers receive — not injected later by JS.
 */

export const SITE_URL = "https://relayflowai.net";
export const SITE_NAME = "Relay Flow AI";
const DEFAULT_OG_IMAGE =
  "https://vibe.filesafe.space/meta/1775934324256015086/og_image.png";
const LOGO_URL =
  "https://assets.cdn.filesafe.space/lHSZcjx2K2lmZM8W6ft9/media/69cda79a1e81b8a20cc0b085.png";

type PageType = "website" | "service" | "article" | "faq";

interface PageSeo {
  title: string;
  description: string;
  type?: PageType;
  ogImage?: string;
  /** For services/articles: the visible H1 / short name. */
  name?: string;
  breadcrumb?: string;
}

export const PAGES: Record<string, PageSeo> = {
  "/": {
    title: "AI Receptionist & Business Automation for Small Businesses",
    description:
      "Relay Flow AI helps small businesses never miss a lead: AI voice agents, missed call text back, smart websites, review automation and lead reactivation that book jobs 24/7.",
  },
  "/services": {
    title: "AI Automation Services for Local Businesses",
    description:
      "Explore Relay Flow AI's services: AI voice agent, missed call text back, smart SEO websites, chatbots, reputation management, lead reactivation, social media and lead generation.",
    breadcrumb: "Services",
  },
  "/services/missed-call-text-back": {
    type: "service",
    name: "Missed Call Text Back",
    title: "Missed Call Text Back Software for Small Businesses",
    description:
      "When you can't pick up, Relay Flow AI instantly texts the caller back, keeps them engaged and captures the lead, so missed calls stop costing you jobs.",
  },
  "/services/ai-voice-agent": {
    type: "service",
    name: "AI Voice Agent",
    title: "AI Voice Agent: 24/7 AI Receptionist That Books Appointments",
    description:
      "An AI receptionist that answers every call on the first ring, captures leads and books appointments 24/7, trained on your business so it sounds natural.",
  },
  "/services/smart-website": {
    type: "service",
    name: "Smart Website",
    title: "Smart Websites: SEO-Optimised Sites That Capture Leads",
    description:
      "SEO-optimised websites with built-in automation that rank on Google, capture leads, and book appointments automatically for local service businesses.",
  },
  "/services/reputation-management": {
    type: "service",
    name: "Reputation Management",
    title: "Reputation Management & Automated Google Review Requests",
    description:
      "Automatically collect 5-star Google reviews from happy customers and build an online reputation that makes your business the obvious local choice.",
  },
  "/services/conversational-chat-bot": {
    type: "service",
    name: "Conversational AI Chatbot",
    title: "Conversational AI Chatbot for Website, Facebook & Instagram",
    description:
      "Automate conversations across your website, Facebook, Instagram and TikTok. Our AI chatbot answers questions instantly and books appointments around the clock.",
  },
  "/services/lead-reactivation": {
    type: "service",
    name: "Lead Reactivation",
    title: "Lead Reactivation Campaigns: Turn Old Leads Into Revenue",
    description:
      "Re-engage past customers and cold leads with automated, personalised SMS and email campaigns that bring them back and book them in.",
  },
  "/services/social-media-management": {
    type: "service",
    name: "Social Media Management",
    title: "AI-Powered Social Media Management for Small Businesses",
    description:
      "AI social media management for Instagram, Facebook and TikTok: on-brand carousel and image posts, a 30-day content calendar, and automatic replies to comments and DMs.",
  },
  "/services/lead-generation": {
    type: "service",
    name: "Lead Generation",
    title: "Meta Ads Lead Generation for Local Service Businesses",
    description:
      "Facebook and Instagram ad campaigns that turn clicks into booked jobs. Relay Flow AI runs Meta ads and automatically follows up every lead.",
  },
  "/services/industries-we-serve": {
    title: "Industries We Serve: Trades, Clinics, Salons & Dealerships",
    description:
      "Tailored AI automation for home services, trades, clinics, salons, car dealerships, garages and professional services across the UK and US.",
    breadcrumb: "Industries We Serve",
  },
  "/faq": {
    type: "faq",
    title: "FAQ: AI Automation, Voice Agents & Pricing Questions",
    description:
      "Answers to common questions about Relay Flow AI: how AI automation works, whether the voice agent sounds robotic, results timelines, the free trial and industries we serve.",
    breadcrumb: "FAQ",
  },
  "/contact": {
    title: "Contact Us: 24/7 Inquiries & Free Consultation",
    description:
      "Relay Flow AI is open 24 hours for inquiries and consultation. Contact us anytime to book a free consultation and see how AI automation can grow your revenue.",
    breadcrumb: "Contact",
  },
  "/revenue-calculator": {
    title: "Missed Call Revenue & ROI Calculator",
    description:
      "Calculate how much revenue your business loses to missed calls and slow follow-up, and see the ROI of automating it with Relay Flow AI.",
    breadcrumb: "Revenue Calculator",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "How Relay Flow AI collects, uses and protects your personal information.",
    breadcrumb: "Privacy Policy",
  },
  "/terms": {
    title: "Terms of Service",
    description:
      "The terms that apply when you use the Relay Flow AI website and services.",
    breadcrumb: "Terms of Service",
  },
  "/blog": {
    title: "Blog: Business Automation & Local Growth Insights",
    description:
      "Guides and strategies on business automation, AI voice agents, local SEO and revenue protection for small businesses.",
    breadcrumb: "Blog",
  },
  "/blog/missed-calls": {
    type: "article",
    name: "The Hidden Cost of Missed Calls: How Small Businesses Are Losing Millions",
    title: "The Hidden Cost of Missed Calls for Small Businesses",
    description:
      "How UK and US small businesses lose hundreds of thousands a year to missed calls, and the automation framework that protects that revenue.",
    ogImage:
      "https://vibe.filesafe.space/1775934324256015086/assets/c64bea19-cc18-4222-a8e8-4f42ba4f2322.png",
  },
  "/blog/smart-websites": {
    type: "article",
    name: "The Death of the Brochure Website: Why You Need a Smart Website",
    title: "The Death of the Brochure Website: Why You Need a Smart Website",
    description:
      "Traditional websites are dead. Learn why your business needs an AI-powered Smart Website to rank on Google, capture leads and automate your backend.",
    ogImage:
      "https://vibe.filesafe.space/1775934324256015086/assets/a263999f-2648-4e9f-9520-458edb26a740.png",
  },
  "/blog/local-seo": {
    type: "article",
    name: "Why SEO Matters So Much for Local Businesses",
    title: "Why Local SEO Matters for Small Businesses",
    description:
      "Why local SEO is the growth engine for UK and US small businesses, and how to stop hiding on page two of Google and win your local market.",
    ogImage:
      "https://vibe.filesafe.space/1775934324256015086/assets/bcc01e42-2bf9-41ea-9460-e41fdbb4f575.png",
  },
  "/blog/memory-vs-systems": {
    type: "article",
    name: "Depending on Memory is Not a Business Strategy",
    title: "Depending on Memory Is Not a Business Strategy",
    description:
      "Why running your business from memory is a massive risk, and how automated systems protect the revenue your memory loses.",
  },
  "/blog/what-does-a-web-designer-do": {
    type: "article",
    name: "What Exactly Does a Web Designer Do?",
    title: "What Exactly Does a Web Designer Do?",
    description:
      "What a web designer actually does beyond making things look good, and why your business needs one to turn its website into a revenue engine.",
  },
};

/**
 * Business contact details (NAP). Shown in the footer and marked up in
 * schema so search engines and AI assistants can read them.
 * The office is home-based, so no street address is published (matches
 * Google's guidance for service-area businesses); only the country is.
 */
export const BUSINESS = {
  phone: "+447700179444",
  phoneDisplay: "+44 7700 179444",
  email: "gbenga@relayflowai.net",
  googleBusinessProfile: "https://share.google/rHW9EAcTYWaqQBolV",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61570957714346",
    "https://www.instagram.com/relay_flow_ai/",
    "https://www.linkedin.com/in/gbenga-aduroja-4ba019149",
    "https://share.google/rHW9EAcTYWaqQBolV",
  ],
};

const organization = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "RelayFlow AI",
  url: SITE_URL,
  logo: LOGO_URL,
  image: DEFAULT_OG_IMAGE,
  description:
    "AI automation agency for small and local service businesses: AI voice agents, missed call text back, smart websites, review automation, chatbots, lead reactivation, social media management and lead generation.",
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  sameAs: BUSINESS.sameAs,
  hasMap: BUSINESS.googleBusinessProfile,
  address: { "@type": "PostalAddress", addressCountry: "GB" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "Australia" },
  ],
  knowsAbout: [
    "AI receptionist",
    "AI voice agents",
    "Missed call text back",
    "Business process automation",
    "Local SEO",
    "Google review management",
    "Lead reactivation",
    "Meta ads lead generation",
  ],
  // From the live reviews widget (reputationhub.site): 11 reviews, all
  // 5 stars, as of 2026-12-02. Update when the review count changes.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: 5,
    bestRating: 5,
    worstRating: 1,
    reviewCount: 11,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI automation services",
    itemListElement: Object.entries(PAGES)
      .filter(([, page]) => page.type === "service")
      .map(([path, page]) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: page.name,
          description: page.description,
          url: `${SITE_URL}${path}`,
        },
      })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    availableLanguage: "English",
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: ["GB", "US", "CA", "AU"],
  },
};

function breadcrumbs(path: string, page: PageSeo) {
  const items = [{ name: "Home", url: `${SITE_URL}/` }];
  const segments = path.split("/").filter(Boolean);
  if (segments[0] === "services" && segments.length > 1)
    items.push({ name: "Services", url: `${SITE_URL}/services` });
  if (segments[0] === "blog" && segments.length > 1)
    items.push({ name: "Blog", url: `${SITE_URL}/blog` });
  items.push({
    name: page.breadcrumb ?? page.name ?? page.title,
    url: `${SITE_URL}${path}`,
  });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function schemaFor(path: string, page: PageSeo, url: string, image: string) {
  const graph: Record<string, unknown>[] = [];

  if (path === "/") {
    graph.push(organization, {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  } else {
    graph.push(organization, breadcrumbs(path, page));
  }

  if (page.type === "service") {
    graph.push({
      "@type": "Service",
      name: page.name,
      serviceType: page.name,
      description: page.description,
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: organization.areaServed,
    });
    const detail = SERVICE_DETAILS[path];
    if (detail) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: detail.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      });
    }
  }

  if (page.type === "article") {
    graph.push({
      "@type": "BlogPosting",
      headline: page.name ?? page.title,
      description: page.description,
      image,
      url,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  if (page.type === "faq") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function pageHead(path: string) {
  const page = PAGES[path];
  if (!page) throw new Error(`No SEO entry for ${path}`);

  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const fullTitle = `${page.title} | ${SITE_NAME}`;
  const image = page.ogImage ?? DEFAULT_OG_IMAGE;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: page.description },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        property: "og:type",
        content: page.type === "article" ? "article" : "website",
      },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: page.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: page.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schemaFor(path, page, url, image)),
      },
    ],
  };
}

export const notFoundHead = {
  meta: [
    { title: `Page Not Found | ${SITE_NAME}` },
    { name: "robots", content: "noindex, follow" },
  ],
};
