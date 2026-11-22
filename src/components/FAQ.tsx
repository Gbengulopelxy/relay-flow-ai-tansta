import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly is AI automation and how does it help my business?",
    answer:
      "AI automation uses artificial intelligence to handle repetitive, time-sensitive tasks that currently require human attention - such as answering phone calls, responding to website enquiries, sending follow-up messages, collecting reviews, and booking appointments. For your business, this means these tasks happen automatically, 24/7, without you or your staff needing to do anything. The result is fewer missed opportunities, faster response times, and more booked jobs.",
  },
  {
    question: "Do I need to be tech-savvy to use RelayFlow AI's services?",
    answer:
      "Absolutely not. We handle everything on the technical side - the setup, the integration, the training, and the ongoing management. You'll have a simple dashboard where you can see your results, and we'll walk you through it. If you can use a smartphone, you can use RelayFlow AI. Our job is to make this effortless for you.",
  },
  {
    question: "Will the AI voice agent sound robotic to my customers?",
    answer:
      "This is one of the most common concerns we hear and it's completely understandable. Modern AI voice technology has advanced dramatically in the past two years. Our AI Voice Agents use natural-sounding voices with realistic conversational patterns that the vast majority of callers cannot distinguish from a human receptionist. We offer a live demo so you can hear exactly how it sounds before committing to anything.",
  },
  {
    question: "What happens if a customer asks something the AI doesn't know?",
    answer:
      "Our AI Voice Agents are trained specifically on your business, which covers the vast majority of scenarios. However, if a caller asks something genuinely outside the AI's knowledge, the system is configured to gracefully acknowledge the limitation, take the caller's details, and ensure a human team member follows up promptly. The AI will never make up information or give incorrect answers.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Results vary depending on which services you use and the current state of your business. Missed Call Text Back and AI Voice Agent typically show results within the first 1-2 weeks, as you immediately stop losing leads to unanswered calls. SEO website results typically begin showing improvement in rankings within 60-120 days, with significant ranking gains by 6 months. Reputation management results compound over time - most clients see meaningful rating improvements within 60 days.",
  },
  {
    question: "What does the free one-month trial include?",
    answer:
      "The free trial gives you access to our full system as agreed in your consultation. There are no stripped-down features or limited versions - you get the real thing, fully set up and running. After the trial period, we'll review the results together and discuss whether and how you'd like to continue. There's no automatic charge and no obligation to carry on.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "We primarily work with home service businesses (plumbers, electricians, roofers, cleaners), automotive businesses (car dealers, garages, mechanics), and other local service businesses that rely on phone enquiries, web leads, and Google to attract customers. If you're unsure whether we're a good fit for your sector, book a free consultation and we'll give you an honest answer.",
  },
  {
    question: "Will you work with businesses outside the UK?",
    answer:
      "Yes. While RelayFlow AI is headquartered in the UK, we work with businesses across the world including United States, Canada, and Australia. Our AI systems and automation tools are fully compatible with all these markets, and we have experience with the nuances of each region's customer behaviour and search landscape.",
  },
  {
    question:
      "How does the Google review automation work? Is it against Google's terms?",
    answer:
      "Our review collection system is fully compliant with Google's terms of service. We simply automate the process of asking your satisfied customers to leave a review - via a personalised SMS or email sent at the right time after a job is completed. We never incentivise reviews, never write fake reviews, and never manipulate ratings. We just make it easy and systematic for happy customers to share their genuine experience.",
  },
  {
    question: "What if I already have a website? Can you still help?",
    answer:
      "Absolutely. Many of our clients come to us with existing websites that aren't performing well. We can audit your current site, identify what's holding back your search rankings, and either optimise your existing site or recommend a rebuild if necessary. We'll always give you an honest assessment rather than pushing you towards unnecessary work.",
  },
  {
    question: "How much does RelayFlow AI cost after the free trial?",
    answer:
      "Our pricing is tailored to each client based on which services they use, the size of their business, and the scope of their requirements. We don't publish generic price lists because we don't believe in one-size-fits-all pricing. What we can tell you is that our pricing is competitive, transparent, and always based on the value we deliver. We'll discuss costs openly during your free consultation.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply book your free 30-minute strategy consultation using the link on our Contact or Home page. We'll spend that time understanding your business and identifying the biggest opportunities. If you're a good fit for what we offer, we'll propose a tailored plan. If you're not quite ready, we'll tell you that too - and point you in the right direction. No pressure, ever.",
  },
  {
    question: "What does your social media management service include?",
    answer:
      "Our social media management focuses on Instagram, Facebook, and TikTok. We create an AI clone of your business that looks and sounds exactly like you, talking in your voice and communicating with your audience authentically. Beyond the AI clone, we also design scroll-stopping carousel posts and static image posts tailored to your brand. We build a complete 30-day content calendar based on the real use cases for your business, mixing AI clone content, carousels, and static images, and we manage the backend for you, including auto-response to comments and direct messages. It's a full social media package, not just scheduled posts.",
  },
  {
    question: "What is an AI clone and how does it represent my business?",
    answer:
      "An AI clone is a digital version of your business trained to look and sound exactly like you. It speaks in your voice, reflects your brand personality, and communicates with your audience across Instagram, Facebook, and TikTok as if you were personally responding. Your followers get a consistent, authentic presence that builds trust, without you spending hours a day on your phone.",
  },
  {
    question:
      "Do you also create carousel and static image posts, or just the AI clone?",
    answer:
      "Both. The AI clone is powerful, but a strong feed needs variety. We design scroll-stopping carousel posts that swipe through multiple panels to tell a story or break down a tip, and polished static image posts that showcase your services, customer wins, and promotions. Every piece is branded, on-message, and built to stop the scroll on Instagram, Facebook, and TikTok.",
  },
  {
    question: "How do the AI clone, carousels, and static images fit together?",
    answer:
      "They work together. Your 30-day content calendar is a deliberate mix of AI clone content, carousel posts, and static images, each serving a different purpose. The AI clone handles authentic, conversational engagement. Carousels educate and keep people swiping. Static images grab attention and drive action. The combination keeps your feed fresh, varied, and impossible to scroll past.",
  },
  {
    question: "Do you offer a guarantee on your social media management?",
    answer:
      "Yes. We stand behind our social media management with a clear guarantee: First, we show you the entire process before you even start, so you know exactly how everything works. Second, we generate free content for you, so you can actually see it before you ever agree to let us manage your social media presence. Third, we deliver on results. You see real, tangible work before you commit a penny.",
  },
  {
    question: "What does your lead generation service involve?",
    answer:
      "Our lead generation service runs Meta ads across Facebook and Instagram to generate real, qualified leads for your business. We handle the targeting, the ad creative, and the campaign structure so your budget goes toward people who are genuinely ready to buy. From writing the ad copy and designing the creative to launching the campaign and optimising it as the data comes in, we manage the entire process. You simply receive the leads and focus on closing them.",
  },
  {
    question: "How is lead generation different from your other services?",
    answer:
      "Services like Missed Call Text Back and AI Voice Agent help you capture and convert the leads you're already getting. Lead generation actively creates new leads by putting your business in front of fresh audiences through paid Meta ads. Many of our clients combine the two, running ads to generate new enquiries while our automation captures and follows up with every one of them.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              Frequently
              <br />
              asked
              <br />
              questions
            </h2>
            <p className="text-gray-600 text-lg">
              Contact us via support if you have any more questions.
            </p>
          </div>
          <div className="lg:w-2/3">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border rounded-lg px-6 data-[state=open]:bg-gray-50"
                >
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
