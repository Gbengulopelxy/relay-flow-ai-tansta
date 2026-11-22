import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { CheckCircle2 } from "lucide-react";

const SocialMediaManagement = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Social Media Management"
        description="AI-powered social media management for Instagram, Facebook, and TikTok. We create an AI clone of your business, design scroll-stopping carousel and static image posts, build a 30-day content calendar, and manage comments and DMs automatically."
        canonicalUrl="https://relayflowai.net/services/social-media-management"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://vibe.filesafe.space/1790147197112601438/assets/09569803-c4d6-474a-8a1a-3d475aee0bf6.png")',
          }}
        />
        <div className="container mx-auto px-4 relative z-20 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            Your Brand Everywhere, On Autopilot
          </h1>
          <p className="text-xl text-white/90 mb-10 [text-shadow:_0_1px_3px_rgba(0,0,0,0.5)]">
            We manage your Instagram, Facebook, and TikTok presence with an AI
            clone of your business, posting, talking in your voice, and engaging
            your audience while you focus on running things.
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
                An AI Clone of Your Business
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Most business owners know they should be active on social
                  media, but between serving customers and running operations,
                  there's never enough time. That's where we come in.
                </p>
                <p>
                  We create an <strong>AI clone of your business</strong> that
                  looks and sounds exactly like you. It speaks in your voice,
                  reflects your brand personality, and communicates with your
                  audience across Instagram, Facebook, and TikTok as if you were
                  personally responding to every comment and message.
                </p>
                <p>
                  Your audience gets a consistent, authentic presence that
                  builds trust and keeps them engaged, without you spending
                  hours a day glued to your phone.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "An AI clone that looks and sounds like your business",
                  "Consistent voice across Instagram, Facebook & TikTok",
                  "Authentic engagement that builds real trust",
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
                src="https://vibe.filesafe.space/1790147197112601438/assets/5af4acd5-fa5d-4435-b591-5cf5d50e44c6.png"
                alt="AI clone of your business on social media"
                loading="lazy"
                className="relative z-10 rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Carousel & Static Image Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Scroll-Stopping Carousels & Static Posts
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  The AI clone is powerful, but a strong feed needs variety. A
                  single format gets scrolled past. That's why we also design
                  <strong> carousel posts and static image posts</strong> that
                  are polished, on-brand, and built to stop the scroll on
                  Instagram, Facebook, and TikTok.
                </p>
                <p>
                  Our carousels swipe through multiple panels to tell a story,
                  break down a tip, or walk a customer through your process. Our
                  static images grab attention in a single frame, showcasing
                  your services, customer wins, and promotions with bold
                  typography and clean, professional design.
                </p>
                <p>Every piece is branded, on-message, and made to stick.</p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Swipeable carousels that educate and keep people engaged",
                  "Polished static images that showcase your services",
                  "Every post branded, on-message, and built to stick",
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
                src="https://vibe.filesafe.space/1790147197112601438/assets/f8aa8f47-5b8d-474c-88b7-f5a9fbc36688.png"
                alt="Carousel and static image social media posts"
                loading="lazy"
                className="relative z-10 rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 30-Day Content Calendar Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                A 30-Day Content Calendar, Built for You
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  No more staring at a blank screen wondering what to post. We
                  build a complete <strong>30-day content calendar</strong>{" "}
                  tailored to your business and the use cases that actually
                  matter to your customers.
                </p>
                <p>
                  The calendar is a deliberate mix of AI clone content, carousel
                  posts, and static images, each serving a different purpose.
                  The AI clone handles authentic, conversational engagement.
                  Carousels educate and keep people swiping. Static images grab
                  attention and drive action.
                </p>
                <p>
                  Every post is planned with purpose, showcasing your services,
                  sharing customer wins, answering common questions, and driving
                  real engagement. You'll always know what's going out, when,
                  and why.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "A full 30-day calendar based on your business use cases",
                  "A mix of AI clone content, carousels, and static images",
                  "Purpose-driven posts that keep your feed fresh and varied",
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
                src="https://vibe.filesafe.space/1790147197112601438/assets/5af4acd5-fa5d-4435-b591-5cf5d50e44c6.png"
                alt="Planned social media content calendar"
                loading="lazy"
                className="relative z-10 rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Backend Management Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                We Manage the Backend for You
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Posting content is only half the job. The real magic happens
                  in the replies. When someone comments on your post or sends a
                  DM, a slow response kills the momentum.
                </p>
                <p>
                  As part of your social media package, we manage the backend
                  with <strong>auto-response to comments and DMs</strong>. Your
                  AI clone engages every interaction promptly, answers
                  questions, qualifies leads, and keeps your audience warm,
                  24/7.
                </p>
                <p>
                  You get the credit for being responsive and attentive, while
                  we handle the heavy lifting behind the scenes.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                {[
                  "Auto-response to comments and direct messages",
                  "Prompt engagement that keeps your audience warm",
                  "Lead qualification built into every conversation",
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
                src="https://vibe.filesafe.space/1790147197112601438/assets/09569803-c4d6-474a-8a1a-3d475aee0bf6.png"
                alt="Automated social media engagement"
                loading="lazy"
                className="relative z-10 rounded-3xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Put Your Social Media on Autopilot?
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Let us build your AI clone, design your carousels and static posts,
            plan your content, and manage your engagement. Book a free
            consultation to see exactly how it works.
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

export default SocialMediaManagement;
