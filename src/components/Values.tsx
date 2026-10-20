import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";

const values = [
  "Transparency - We show you exactly what we're doing and why",
  "Results - We measure everything and optimise relentlessly",
  "Integrity - We only take on clients we genuinely believe we can help",
  "Innovation - We stay ahead of AI developments so you don't have to",
  "Partnership - We think of ourselves as your growth partner, not just a supplier",
];

const features = [
  "Missed Call Text back",
  "Smart Website",
  "AI voice agent",
  "Seamless Integrations",
  "24/7 Customer Support",
  "Reputation Management",
  "Appointment Reminder",
  "Conversational Chatbots",
  "Dedicated Onboarding",
];

export function Values() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left Column: Values & Mission */}
          <div className="flex-1 space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Our Values
              </h3>
              <ul className="space-y-4">
                {values.map((value, i) => (
                  <li key={i} className="flex gap-3 text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our mission is simple: to give every local business - regardless
                of size - access to the same AI growth tools that were
                previously only available to enterprise companies. We believe
                technology should level the playing field, not widen it.
              </p>
            </div>
          </div>

          {/* Right Column: Software Access Card */}
          <div className="flex-1">
            <div className="bg-[#4a4f54] rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden h-full">
              {/* Dark overlay to match the original design's slightly darker card look */}
              <div className="absolute inset-0 bg-black/20"></div>

              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-tight">
                  Get instant access to our software that shows you a proven way
                  to create magnetic offers.
                </h3>

                <h4 className="text-xl font-semibold text-white mb-6">
                  What is included
                </h4>

                <ul className="space-y-4 mb-10">
                  {features.map((feature, i) => (
                    <li key={i} className="flex gap-3 text-gray-200">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-medium"
                >
                  <Link to="/Contact">Book Free consultation</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
