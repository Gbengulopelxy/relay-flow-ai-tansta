import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const LeadGeneration = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Lead Generation"
        description="Run Meta ads that generate real leads for your business. We handle Facebook and Instagram ad campaigns that turn clicks into booked jobs and paying customers."
        canonicalUrl="https://relayflowai.net/services/lead-generation"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1790147197112601438/assets/a20aa4c2-b926-4b13-b06c-0c68ecb72e41.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            More Leads. More Customers. Less Guesswork.
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            We run Meta ads that put your business in front of the right people
            on Facebook and Instagram, and turn that attention into a steady
            stream of qualified leads.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Start Generating Leads</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Meta Ads That Actually Generate Leads
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Running ads yourself often means burning money on clicks that
                  never turn into customers. The problem isn't the platform,
                  it's the targeting, the creative, and the follow-up.
                </p>
                <p>
                  We run <strong>Meta ads</strong> across Facebook and Instagram
                  designed from the ground up to generate leads for your
                  business. We handle the targeting, the ad creative, and the
                  campaign structure so your budget goes toward people who are
                  genuinely ready to buy.
                </p>
                <p>
                  The result is a predictable flow of new enquiries instead of
                  hoping the phone rings on its own.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Meta ads on Facebook & Instagram built to generate leads",
                  "Precise targeting that reaches ready-to-buy customers",
                  "A predictable flow of new enquiries, not random clicks",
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
                src="https://vibe.filesafe.space/1790147197112601438/assets/089dcb6f-8e1e-4ae7-b082-1ac6ed6afa19.png"
                alt="Meta Ads dashboard with lead performance"
                loading="lazy"
                className="relative z-10 rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                We Handle the Whole Campaign
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  You don't need to learn ad managers, audience builders, or
                  split testing. We take care of every moving part so your
                  campaigns run efficiently from day one.
                </p>
                <p>
                  From writing the ad copy and designing the creative to
                  launching the campaign and optimising it as the data comes in,
                  we manage the entire process. You simply receive the leads and
                  focus on closing them.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Ad copy and creative written and designed for you",
                  "Campaign launch, monitoring, and ongoing optimisation",
                  "Clear reporting on what your budget is producing",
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
                src="https://vibe.filesafe.space/1790147197112601438/assets/089dcb6f-8e1e-4ae7-b082-1ac6ed6afa19.png"
                alt="Lead generation campaign management"
                loading="lazy"
                className="relative z-10 rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready for a Predictable Lead Flow?
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Let us run your Meta ads and turn ad spend into real, qualified
            leads. Book a free consultation to map out your campaign.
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

export default LeadGeneration;
