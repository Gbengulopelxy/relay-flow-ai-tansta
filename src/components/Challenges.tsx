import { CheckCircle2 } from "lucide-react";

const challenges = [
  {
    title: "Problem 1: Repetitive Manual Tasks",
    description:
      "Many individuals and businesses miss out on valuable deductions due to a lack of understanding or organisation.",
  },
  {
    title: "Problem 2: Missed Calls Are Costing You More Than You Think",
    description:
      "Every unanswered call is a potential customer walking straight to your competitor. For most trades businesses, the phone is the primary sales channel and if you can't answer it, someone else will.",
  },
  {
    title:
      "Problem 3: No-Shows and Wasted Appointments Are Draining Your Time and Revenue",
    description:
      "You block out time in your diary. You travel to the job. Nobody's home. No call. No message. This is one of the most frustrating and financially damaging problems for any service business. And it's almost entirely preventable.",
  },
  {
    title: "Problem 4: Managing Multiple Disconnected Tools Creates Chaos",
    description:
      "Most businesses are stitching together five, six, or even ten different platforms, a separate tool for calls, another for bookings, one for reviews, another for their website. They don't talk to each other, data falls through the cracks, and your team wastes hours managing the mess.",
  },
  {
    title:
      "Problem 5: A Weak Online Reputation Is Sending Customers to Your Competitors",
    description:
      "Before any customer calls you, they've already Googled you. They've read your reviews. If your Google rating is low, if you have fewer reviews than a competitor, or if your last review was six months ago many of them won't bother getting in touch. Your reputation is your most powerful sales tool, and most businesses are leaving it entirely to chance",
  },
  {
    title:
      "Problem 6: Your Business Is Invisible on Google And Losing Jobs Because of It",
    description:
      "If your business isn't showing up on the first page of Google when someone searches for your service in your area, those potential customers don't know you exist. They're calling your competitors and booking jobs that should have been yours. A weak online presence isn't just a marketing problem — it's a revenue problem.",
  },
  {
    title: "Problem 7: Slow Response Times Are Killing Your Conversion Rate",
    description:
      "Speed wins in the local services market. It's not always the best business that gets the job . it is the one that responds first. If you're taking hours to return calls or reply to web enquiries, you're handing business to faster competitors.",
  },
  {
    title:
      "Problem 8: Your Old Leads Are a Goldmine But You're Not Mining Them",
    description:
      "Most businesses are sitting on a database of past enquiries, former customers, and old quotes that never converted and doing absolutely nothing with them. These aren't dead leads. They're people who already showed interest in what you offer. With the right re-engagement strategy, a significant percentage of them can be converted into paying customers right now, without spending a penny on new advertising.",
  },
];

export function Challenges() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Have You Been Facing These Challenges?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We understand how time-consuming manual processes can be. Here's how
            our automation software can help:
          </p>
        </div>

        <div className="space-y-6">
          {challenges.map((challenge, index) => (
            <div
              key={index}
              className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 flex gap-4 transition-all duration-300 hover:shadow-md"
            >
              <div className="mt-1 flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {challenge.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {challenge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
