import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const ReputationManagement = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Reputation Management"
        description="Automatically collect positive reviews from happy customers and build an online reputation that makes you the obvious choice."
        canonicalUrl="https://relayflowai.net/services/reputation-management"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1775934324256015086/assets/24a9f9cc-4d58-4bc6-a983-d81bd10544cc.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Dominate Local Search with 5-Star Reviews
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Automatically collect positive reviews from happy customers and
            build an online reputation that makes you the obvious choice.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Boost Your Reputation</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Your Reputation is Your Best Sales Tool
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Before a customer ever calls you, they Google you. If your
                  competitors have more reviews or a higher rating, you are
                  losing business—even if your service is better.
                </p>
                <p>
                  Our Reputation Management system automates the process of
                  asking for reviews. As soon as a job is marked complete, our
                  system sends a polite, automated text or email asking your
                  satisfied customer to leave a review on Google or Facebook.
                </p>
                <p>
                  By consistently generating fresh, positive reviews, you
                  improve your local SEO rankings, build trust instantly, and
                  convert more searchers into paying clients without spending
                  extra on ads.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Automated review requests via SMS and email",
                  "Filter out negative feedback before it goes public",
                  "Boost your Google Business Profile rankings",
                  "Build instant trust with potential customers",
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
                src="https://vibe.filesafe.space/1775934324256015086/assets/595f5e85-934c-4c5b-bbb4-b2089d01fdc8.png"
                alt="5-Star Google Reviews on Smartphone"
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

export default ReputationManagement;
