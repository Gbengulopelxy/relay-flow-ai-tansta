import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Solution } from "@/components/Solution";
import { Provide } from "@/components/Provide";
import { Guarantee } from "@/components/Guarantee";
import { Ready } from "@/components/Ready";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";

const Services = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      <SEO
        title="Our Services"
        description="Explore our AI automation services designed to help local businesses scale and increase revenue."
        canonicalUrl="https://relayflowai.net/services"
      />
      <Navbar />
      <Solution />
      <Reviews />
      <Provide />
      <Guarantee />
      <Ready />
      <Footer />
    </div>
  );
};

export default Services;
