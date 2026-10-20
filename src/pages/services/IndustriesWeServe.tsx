import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import {
  CheckCircle2,
  Wrench,
  Car,
  HeartPulse,
  Scissors,
  Briefcase,
  Store,
} from "lucide-react";

const industries = [
  {
    title: "Home Services & Trades",
    icon: <Wrench className="w-8 h-8 text-primary" />,
    description:
      "Whether you're a plumber, electrician, or roofer, stop missing calls while on the job. Our AI ensures every emergency enquiry is answered instantly, booking the job before they call the next business.",
  },
  {
    title: "Health & Wellness Clinics",
    icon: <HeartPulse className="w-8 h-8 text-primary" />,
    description:
      "Dentists, chiropractors, and medical spas can automate appointment scheduling, send reminders, and reactivate past patients without adding to the receptionist's workload.",
  },
  {
    title: "Beauty & Salons",
    icon: <Scissors className="w-8 h-8 text-primary" />,
    description:
      "Keep your chairs full. Our systems handle booking enquiries, answer questions about your services, and collect glowing local reviews while you focus on your clients.",
  },
  {
    title: "Auto Dealerships & Mechanics",
    icon: <Car className="w-8 h-8 text-primary" />,
    description:
      "From booking MOTs and services to handling car sales enquiries, our automation ensures your garage runs smoothly, increasing your revenue and freeing up your time.",
  },
  {
    title: "Professional Services",
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    description:
      "Lawyers, accountants, and real estate agents can automatically qualify leads, schedule consultations, and follow up with high-value clients instantly to close more deals.",
  },
  {
    title: "Local Retail & Hospitality",
    icon: <Store className="w-8 h-8 text-primary" />,
    description:
      "Restaurants and local shops can use AI to answer common questions about opening hours, handle reservations, and send promotional text offers to loyal local customers.",
  },
];

const IndustriesWeServe = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Industries We Serve"
        description="Tailored automation for local businesses, home services, clinics, salons, dealerships, and professional services."
        canonicalUrl="https://relayflowai.net/services/industries-we-serve"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1775934324256015086/assets/46defa55-a546-4ab0-9c16-32651535a4ca.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Tailored Automation for Local Businesses & Services
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            We specialize in helping local businesses—from home service
            providers to brick-and-mortar stores and professional clinics—stop
            losing leads, save time, and increase revenue through smart AI
            automation.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">See How We Can Help You</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Industries We Empower
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              If your local business relies on phone calls, foot traffic, web
              enquiries, and community reputation to win customers, you are in
              the right place. We understand that you are busy working{" "}
              <em>in</em> your business, which is why we build systems to work{" "}
              <em>on</em> your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-muted rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 border border-border"
              >
                <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                  {industry.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {industry.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      {/* Bottom CTA */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Not on the list?
          </h2>
          <p className="text-lg text-gray-300 mb-10">
            If you run a local business that needs more automation and better
            lead conversion, our skill set can help you achieve your goals.
            Let's talk.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Book a Free Consultation</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default IndustriesWeServe;
