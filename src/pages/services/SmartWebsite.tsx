import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const SmartWebsite = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Smart Websites"
        description="SEO-optimized websites with built-in automation to capture leads and book appointments automatically."
        canonicalUrl="https://relayflowai.net/services/smart-website"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1775934324256015086/assets/5920f7f5-1c0b-4792-b911-35295267b519.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Smart, SEO-Optimized Websites That Convert
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Your website shouldn't just be an online brochure. It should be a
            lead-generating machine that runs your business automatically.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Upgrade Your Website</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Turn Traffic Into Paying Clients
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  A great website does more than just look good. It acts as your
                  hardest-working employee. Our Smart Websites are built with
                  advanced SEO strategies to ensure you rank high on Google and
                  get found by local customers looking for your services.
                </p>
                <p>
                  Once a visitor lands on your site, our built-in automation
                  takes over. From intelligent chat widgets that answer
                  questions to automated booking systems that schedule
                  appointments directly into your calendar, your website
                  captures every lead.
                </p>
                <p>
                  Stop losing customers to competitors with better online
                  presence. We build fast, mobile-friendly, and
                  highly-converting sites that prove their value by
                  significantly increasing your revenue.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "SEO-optimized to rank higher on Google",
                  "Automated lead capture and booking systems",
                  "Fast, mobile-responsive, and beautiful design",
                  "Built-in chat widgets for instant communication",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-700 font-medium">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-3"></div>
              <img
                src="https://vibe.filesafe.space/1775934324256015086/assets/a41e085d-690b-4a46-acc0-04ecb2bb8dd0.png"
                alt="Smart Website on Laptop"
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

export default SmartWebsite;
