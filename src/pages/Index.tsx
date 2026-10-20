import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Challenges } from "@/components/Challenges";
import { Solution } from "@/components/Solution";
import { Provide } from "@/components/Provide";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Values } from "@/components/Values";
import { Guarantee } from "@/components/Guarantee";
import { Ready } from "@/components/Ready";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Home"
        description="Discover how our proven automation framework helps you convert more leads, follow up faster, and close deals while you sleep."
        canonicalUrl="https://relayflowai.net/"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Relay Flow AI",
          url: "https://relayflowai.net",
          description: "Custom Solutions For Small Scale Businesses",
        }}
      />
      <Navbar />
      <Hero />
      <Challenges />
      <Solution />
      <Reviews />
      <Provide />
      <WhyChooseUs />
      <Values />
      <Guarantee />
      <Ready />
      <Footer />
    </div>
  );
};

export default Index;
