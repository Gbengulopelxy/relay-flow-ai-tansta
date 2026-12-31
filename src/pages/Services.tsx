import { Navbar } from "@/components/Navbar";
import { Ready } from "@/components/Ready";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";

// This page must stay different from the homepage: it used to reuse the
// homepage sections (98% the same text), which made Google see duplicates.
const groups = [
  {
    title: "Answer every enquiry",
    intro:
      "For businesses that lose work because nobody can pick up the phone or reply in time.",
    services: [
      {
        name: "AI Voice Agent",
        to: "/services/ai-voice-agent",
        text: "An AI receptionist that picks up your calls day and night, answers common questions and puts appointments in your diary.",
      },
      {
        name: "Missed Call Text Back",
        to: "/services/missed-call-text-back",
        text: "When a call goes unanswered, the caller gets a text from your business within seconds, so the conversation carries on.",
      },
      {
        name: "Conversational Chatbot",
        to: "/services/conversational-chat-bot",
        text: "One assistant for your website chat and social messages that replies straight away and books people in.",
      },
    ],
  },
  {
    title: "Get found and chosen",
    intro:
      "For businesses that do great work but are hard to find online, or look quieter than their competitors.",
    services: [
      {
        name: "Smart Websites",
        to: "/services/smart-website",
        text: "A fast, mobile-friendly website built around local searches, with forms and booking connected to your follow-up.",
      },
      {
        name: "Reputation Management",
        to: "/services/reputation-management",
        text: "Review requests sent after each job, reminders for those who forget, and help replying to every review.",
      },
      {
        name: "Social Media Management",
        to: "/services/social-media-management",
        text: "Planned, designed and scheduled posts for your channels, with comments and messages answered.",
      },
    ],
  },
  {
    title: "Bring in more work",
    intro:
      "For businesses ready to take on more jobs, from new customers or from people who already know them.",
    services: [
      {
        name: "Meta Ads Lead Generation",
        to: "/services/lead-generation",
        text: "Facebook and Instagram campaigns aimed at your service area, with each new lead contacted automatically.",
      },
      {
        name: "Lead Reactivation",
        to: "/services/lead-reactivation",
        text: "Friendly text and email campaigns to past customers and old quotes, turning a forgotten list into bookings.",
      },
      {
        name: "Industries We Serve",
        to: "/services/industries-we-serve",
        text: "See how these systems fit trades, clinics, salons, garages, dealerships and professional services.",
      },
    ],
  },
];

const choosing = [
  {
    problem: "You miss calls while you're on a job",
    advice:
      "Start with Missed Call Text Back. Add the AI Voice Agent if you want every call answered.",
  },
  {
    problem: "People visit your website but don't get in touch",
    advice: "Look at a Smart Website, with the chatbot to answer questions.",
  },
  {
    problem: "Competitors have more Google reviews than you",
    advice: "Reputation Management is the place to begin.",
  },
  {
    problem: "You have a long list of old customers and quotes",
    advice:
      "Try Lead Reactivation before spending on ads. These people already know you.",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-16 bg-[#1a1a1a] text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            AI Automation Services for Local Businesses
          </h1>
          <p className="text-xl text-white/90 mb-10">
            Choose one service to fix your biggest leak, or combine several into
            one connected system. We set everything up and look after it for
            you.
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

      {groups.map((group, i) => (
        <section
          key={group.title}
          className={i % 2 ? "py-16 bg-gray-50" : "py-16 bg-white"}
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {group.title}
            </h2>
            <p className="text-lg text-gray-600 mb-10 max-w-3xl">
              {group.intro}
            </p>
            <ul className="grid gap-6 md:grid-cols-3">
              {group.services.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-primary hover:shadow-lg"
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {service.text}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 font-semibold text-primary">
                      Learn more
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">
            Not Sure Where to Start?
          </h2>
          <dl className="grid gap-6 sm:grid-cols-2">
            {choosing.map((item) => (
              <div
                key={item.problem}
                className="rounded-2xl bg-white border border-gray-200 p-6"
              >
                <dt className="font-bold text-gray-900 mb-2">{item.problem}</dt>
                <dd className="text-gray-600 leading-relaxed">{item.advice}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Reviews />
      <Ready />
      <Footer />
    </div>
  );
};

export default Services;
