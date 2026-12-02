import { Link } from "@/lib/router-compat";
import { BUSINESS } from "@/lib/seo";
import { openCookieSettings } from "@/components/CookieConsent";

// Plain, always-rendered links so Google and AI crawlers can discover every
// service and article (the navbar's services dropdown isn't in the SSR HTML).
const columns = [
  {
    heading: "Services",
    links: [
      { name: "AI Voice Agent", to: "/services/ai-voice-agent" },
      { name: "Missed Call Text Back", to: "/services/missed-call-text-back" },
      { name: "Smart Website", to: "/services/smart-website" },
      {
        name: "Conversational Chat Bot",
        to: "/services/conversational-chat-bot",
      },
      { name: "Reputation Management", to: "/services/reputation-management" },
      { name: "Lead Reactivation", to: "/services/lead-reactivation" },
      { name: "Lead Generation", to: "/services/lead-generation" },
      {
        name: "Social Media Management",
        to: "/services/social-media-management",
      },
      { name: "Industries We Serve", to: "/services/industries-we-serve" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { name: "Blog", to: "/blog" },
      { name: "The Hidden Cost of Missed Calls", to: "/blog/missed-calls" },
      { name: "Why You Need a Smart Website", to: "/blog/smart-websites" },
      { name: "Why Local SEO Matters", to: "/blog/local-seo" },
      { name: "Memory vs Systems", to: "/blog/memory-vs-systems" },
      {
        name: "What Does a Web Designer Do?",
        to: "/blog/what-does-a-web-designer-do",
      },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "Home", to: "/" },
      { name: "All Services", to: "/services" },
      { name: "Revenue Calculator", to: "/revenue-calculator" },
      { name: "FAQ", to: "/faq" },
      { name: "Contact Us", to: "/contact" },
      { name: "Privacy Policy", to: "/privacy-policy" },
      { name: "Terms of Service", to: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <img
          loading="lazy"
          decoding="async"
          src="https://vibe.filesafe.space/1775934324256015086/attachments/81a92daf-b0fa-4819-a432-06d32819f3bc.png"
          alt="Relay Flow AI logo"
          className="h-24 md:h-32 w-auto mx-auto mb-10 object-contain rounded-lg shadow-lg"
        />

        <nav
          aria-label="Footer"
          className="grid gap-8 sm:grid-cols-3 max-w-4xl mx-auto mb-10 text-center sm:text-left"
        >
          {columns.map((col) => (
            <div key={col.heading}>
              <p className="text-white font-semibold mb-3">{col.heading}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <address className="not-italic text-gray-400 text-center mb-4 space-x-2">
          <span className="text-white font-medium">Relay Flow AI</span>
          <span aria-hidden="true">·</span>
          <a href={`tel:${BUSINESS.phone}`} className="hover:text-primary">
            {BUSINESS.phoneDisplay}
          </a>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${BUSINESS.email}`} className="hover:text-primary">
            {BUSINESS.email}
          </a>
          <span aria-hidden="true">·</span>
          <span>Open 24/7</span>
        </address>

        <ul className="flex justify-center gap-5 mb-6 text-gray-400 text-sm">
          <li>
            <a
              href="https://www.facebook.com/profile.php?id=61570957714346"
              target="_blank"
              rel="me noopener"
              className="hover:text-primary"
            >
              Facebook
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/relay_flow_ai/"
              target="_blank"
              rel="me noopener"
              className="hover:text-primary"
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/gbenga-aduroja-4ba019149"
              target="_blank"
              rel="me noopener"
              className="hover:text-primary"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={BUSINESS.googleBusinessProfile}
              target="_blank"
              rel="me noopener"
              className="hover:text-primary"
            >
              Google
            </a>
          </li>
        </ul>

        <p className="text-gray-500 text-center text-sm">
          © {new Date().getFullYear()} Relay Flow AI. All rights reserved.{" "}
          <button
            type="button"
            onClick={openCookieSettings}
            className="underline hover:text-primary"
          >
            Cookie settings
          </button>
        </p>
      </div>
    </footer>
  );
}
