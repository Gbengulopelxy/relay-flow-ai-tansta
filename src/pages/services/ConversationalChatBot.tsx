import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const ConversationalChatBot = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Conversational AI Chatbot"
        description="Automate conversations across your website, Facebook, Instagram, and TikTok to instantly answer questions and book appointments."
        canonicalUrl="https://relayflowai.net/services/conversational-chat-bot"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1775934324256015086/assets/fb05be70-c389-42ff-83f6-45e366ac58c9.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Engage Customers Everywhere with AI Chat
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Automate conversations across your website, Facebook, Instagram, and
            TikTok to instantly answer questions and book appointments.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
          >
            <Link to="/contact">Get Your AI Chatbot</Link>
          </Button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Omnichannel Conversational AI
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Today's customers expect instant responses, whether they are
                  visiting your website, browsing your Facebook page, or
                  messaging you on Instagram and TikTok. If you take too long to
                  reply, they move on.
                </p>
                <p>
                  Our Conversational Chatbot is trained specifically on your
                  business. It engages with your visitors in real-time,
                  answering their questions accurately and guiding them toward a
                  sale or a booked appointment.
                </p>
                <p>
                  By unifying all your messaging channels into one smart AI
                  system, you ensure that no lead slips through the cracks. The
                  AI handles the repetitive questions, freeing you up to focus
                  on the actual work.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Works across Website, Facebook, Instagram, and TikTok",
                  "Trained specifically on your business data",
                  "Answers questions and books appointments instantly",
                  "Available 24/7 to capture leads while you sleep",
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
                src="https://vibe.filesafe.space/1775934324256015086/assets/9f040cf1-400d-4d3c-a4c8-c0b7b0a3ff9b.png"
                alt="AI Chatbot Interface"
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

export default ConversationalChatBot;
