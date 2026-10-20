import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const AIVoiceAgent = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="AI Voice Agent"
        description="Our intelligent AI Voice Agent answers calls, captures leads, and books appointments for you 24/7."
        canonicalUrl="https://relayflowai.net/services/ai-voice-agent"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1775934324256015086/assets/a664d22e-ca1a-4def-9516-d7010932e2ef.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Your 24/7 AI Receptionist
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Our intelligent AI Voice Agent answers calls, captures leads, and
            books appointments for you—so you never miss an opportunity, day or
            night.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Book a Demo</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Automate Your Call Handling
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Imagine having a dedicated receptionist who never sleeps,
                  never takes a break, and answers every single call on the
                  first ring. That's exactly what our AI Voice Agent does for
                  your business.
                </p>
                <p>
                  Trained specifically on your business information, our AI can
                  handle incoming calls with a natural, conversational voice. It
                  can answer frequently asked questions, qualify leads, and even
                  book appointments directly into your calendar.
                </p>
                <p>
                  By ensuring every call is answered professionally, you capture
                  more leads, provide better customer service, and significantly
                  increase your revenue—all without hiring additional staff.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Answers calls 24/7 on the first ring",
                  "Sounds natural and conversational",
                  "Answers FAQs and qualifies leads",
                  "Books appointments directly into your calendar",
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
                src="https://vibe.filesafe.space/1775934324256015086/assets/9316da5b-0c96-410b-875b-feef7f781f34.png"
                alt="AI Voice Agent Interface"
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
            Ready to Automate Your Phone Lines?
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Let our AI Voice Agent handle your calls and watch your business
            grow. Get in touch to hear a live demo of how it sounds.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <a
              href="https://nocode.nexusaiauto.com/form/67bfa7db-76f5-4c81-a19b-f398a7a6aee9"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hear a Live Demo
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AIVoiceAgent;
