import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const MissedCallTextBack = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Missed Call Text Back"
        description="When you can't pick up, our AI instantly texts your customer back. Keep them engaged, capture the lead, and increase your revenue."
        canonicalUrl="https://relayflowai.net/services/missed-call-text-back"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1775934324256015086/assets/ee3d8886-e51e-4b2b-803d-fe8c5f62f94d.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Never Lose a Lead to a Missed Call Again
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            When you can't pick up, our AI instantly texts your customer back.
            Keep them engaged, capture the lead, and increase your revenue
            effortlessly.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Get Started Today</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Turn Missed Calls Into Booked Jobs
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  As a busy business owner, you can't always answer the phone.
                  Whether you're under a sink, on a roof, or talking to another
                  customer, missed calls are inevitable. But every missed call
                  is a potential customer walking straight to your competitor.
                </p>
                <p>
                  Our <strong>Missed Call Text Back</strong> system ensures that
                  the moment you miss a call, the caller receives an immediate,
                  friendly text message from your business. For example:{" "}
                  <em>
                    "Hi, this is [Your Business]. We're on a job right now, but
                    how can we help you today?"
                  </em>
                </p>
                <p>
                  This simple automation stops the customer from calling the
                  next business on Google. It keeps them engaged, makes them
                  feel valued, and allows you to capture the lead via text until
                  you're free to respond.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Instantly engage customers when you can't answer",
                  "Stop leads from calling your competitors",
                  "Increase your conversion rate and revenue",
                  "Look professional and responsive 24/7",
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
                src="https://vibe.filesafe.space/1775934324256015086/assets/c34625cb-eecd-4168-b11f-ca0bd042d501.png"
                alt="Tradesperson smiling at phone"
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
            Stop Leaving Money on the Table
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Let our AI handle your missed calls so you can focus on doing what
            you do best. Book a free consultation to see how it works.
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

export default MissedCallTextBack;
