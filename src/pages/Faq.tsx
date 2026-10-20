import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { FAQ } from "@/components/FAQ";
import { Ready } from "@/components/Ready";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";

const Faq = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      <SEO
        title="FAQ"
        description="Frequently asked questions about Nexus AI Auto and our automation services."
        canonicalUrl="https://relayflowai.net/faq"
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [],
        }}
      />
      <Navbar />
      <FAQ />
      <Reviews />
      <Ready />
      <Footer />
    </div>
  );
};

export default Faq;
