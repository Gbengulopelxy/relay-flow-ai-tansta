import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const LeadReactivation = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Lead Reactivation"
        description="Re-engage your past customers and cold leads with automated, personalized campaigns that bring them back to your business."
        canonicalUrl="https://relayflowai.net/services/lead-reactivation"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1775934324256015086/assets/b15c96a6-7b70-4199-ae35-c1b6c928912b.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Turn Old Leads Into New Revenue
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Re-engage your past customers and cold leads with automated,
            personalized campaigns that bring them back to your business.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Reactivate Your Leads</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Your Database is a Goldmine
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Most businesses are sitting on a database of past customers,
                  old quotes that never converted, and cold enquiries. Instead
                  of constantly spending money on new ads, why not tap into the
                  people who already know your brand?
                </p>
                <p>
                  Our Lead Reactivation system uses smart automation to send
                  highly targeted, conversational SMS and email campaigns to
                  your old lists. We craft compelling offers that reignite their
                  interest and prompt them to reply.
                </p>
                <p>
                  Once they reply, our AI takes over the conversation, answering
                  their questions and seamlessly booking them into your
                  calendar. It's the fastest and most cost-effective way to
                  generate a sudden influx of cash and appointments.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Generate new revenue without ad spend",
                  "Automated SMS and email re-engagement campaigns",
                  "AI handles the replies and books the appointments",
                  "Perfect for seasonal offers and new service launches",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-700 font-medium">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform -rotate-3"></div>
              <img
                src="https://vibe.filesafe.space/1775934324256015086/assets/befd87f9-8c44-4327-8ed3-f078a285cfe7.png"
                alt="Lead Reactivation Dashboard"
                loading="lazy"
                className="relative z-10 rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Reviews />
      <Footer />
    </div>
  );
};

export default LeadReactivation;
