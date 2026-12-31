/**
 * Unique, page-specific content for each service page.
 *
 * Google was folding thin service pages into /services as duplicates
 * ("Duplicate, Google chose different canonical than user"). Each service now
 * carries its own how-it-works steps, ideal customers and FAQs, rendered on the
 * server by <ServiceDetails /> and mirrored as FAQPage schema in seo.ts.
 */

export interface ServiceDetail {
  /** Short service name used in headings. */
  name: string;
  steps: { title: string; text: string }[];
  idealFor: string[];
  faqs: { question: string; answer: string }[];
  /** Paths of related service pages. */
  related: string[];
}

export const SERVICE_LINKS: Record<string, string> = {
  "/services/ai-voice-agent": "AI Voice Agent",
  "/services/missed-call-text-back": "Missed Call Text Back",
  "/services/smart-website": "Smart Websites",
  "/services/conversational-chat-bot": "Conversational Chatbot",
  "/services/reputation-management": "Reputation Management",
  "/services/lead-reactivation": "Lead Reactivation",
  "/services/social-media-management": "Social Media Management",
  "/services/lead-generation": "Meta Ads Lead Generation",
  "/services/industries-we-serve": "Industries We Serve",
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "/services/lead-reactivation": {
    name: "Lead Reactivation",
    steps: [
      {
        title: "Gather your old contacts",
        text: "We collect past customers, unconverted quotes and cold enquiries from your CRM, spreadsheets, booking software or phone exports, then clean the list and remove anyone who has opted out.",
      },
      {
        title: "Write a reason to reply",
        text: "We write a short, personal SMS and email sequence built around a genuine offer, such as a seasonal service, a returning-customer discount or a free check-up, so the message feels like it came from you.",
      },
      {
        title: "Send in controlled batches",
        text: "Messages go out in small batches so your team is never flooded, and every reply is tracked in one inbox.",
      },
      {
        title: "AI follows up and books",
        text: "When someone replies, the AI answers their questions, handles common objections and books them straight into your calendar, handing over to you when a person is needed.",
      },
    ],
    idealFor: [
      "Businesses with hundreds of past customers who haven't bought in 6+ months",
      "Trades and home services sitting on old quotes that never converted",
      "Clinics, salons and gyms that want to fill quiet weeks",
      "Any business launching a new service or seasonal offer",
    ],
    faqs: [
      {
        question: "How many old leads do I need for lead reactivation to work?",
        answer:
          "There is no strict minimum, but campaigns work best with a few hundred contacts or more. Even smaller lists can produce bookings because these people already know your business.",
      },
      {
        question: "Is it legal to message my old customers?",
        answer:
          "Yes, as long as they gave you their details through a previous enquiry or purchase and haven't opted out. Every message includes an easy way to unsubscribe, and we remove opted-out contacts before anything is sent.",
      },
      {
        question: "How quickly will I see results?",
        answer:
          "Replies usually start arriving within hours of the first batch going out, which makes lead reactivation one of the fastest ways to create new appointments without paying for ads.",
      },
      {
        question: "Will the messages sound automated?",
        answer:
          "No. We write conversational, personalised messages in your tone of voice, and the AI replies naturally to questions instead of sending generic templates.",
      },
    ],
    related: [
      "/services/missed-call-text-back",
      "/services/conversational-chat-bot",
      "/services/reputation-management",
    ],
  },

  "/services/smart-website": {
    name: "Smart Websites",
    steps: [
      {
        title: "Discovery call",
        text: "We learn about your services, service area, ideal customers and competitors so the site is built around the searches your customers actually make.",
      },
      {
        title: "Design and copy",
        text: "We design a fast, mobile-first website with clear calls to action, write SEO-focused page copy for each service, and set up click-to-call and booking.",
      },
      {
        title: "Lead capture built in",
        text: "Every form, chat and booking request flows into one CRM, with instant SMS and email follow-up so no enquiry is left waiting.",
      },
      {
        title: "Launch and improve",
        text: "We set up Google Search Console, a sitemap and structured data, then keep improving the site based on what visitors do.",
      },
    ],
    idealFor: [
      "Local businesses whose current website brings in few or no enquiries",
      "Service providers who want to rank for '[service] near me' searches",
      "Businesses without a website, or with one that is slow on mobile",
      "Owners who want enquiries to land in one place automatically",
    ],
    faqs: [
      {
        question: "What makes a smart website different from a normal website?",
        answer:
          "A smart website does more than look good. It is built for local SEO, loads quickly on mobile, and connects to automation so every enquiry gets an instant reply and is tracked in a CRM.",
      },
      {
        question: "Will my website be optimised for Google?",
        answer:
          "Yes. Each site includes unique titles and descriptions, structured data, a sitemap, fast loading and service-specific pages so Google understands what you offer and where.",
      },
      {
        question: "Can you redesign my existing website?",
        answer:
          "Yes. We can rebuild an existing site while keeping your domain and redirecting old pages so you don't lose the search visibility you already have.",
      },
      {
        question: "Do I need technical skills to manage the website?",
        answer:
          "No. We handle the technical setup and updates, and you can request changes whenever you need them.",
      },
    ],
    related: [
      "/services/conversational-chat-bot",
      "/services/reputation-management",
      "/services/lead-generation",
    ],
  },

  "/services/ai-voice-agent": {
    name: "AI Voice Agent",
    steps: [
      {
        title: "Train it on your business",
        text: "We load the AI receptionist with your services, prices you're happy to share, opening hours, service area and the questions callers ask most.",
      },
      {
        title: "Connect your calendar",
        text: "The agent is linked to your booking calendar so it only offers times you are genuinely available.",
      },
      {
        title: "Answer every call",
        text: "It answers calls 24/7, or only after hours and when you're busy, qualifies the caller and books the appointment.",
      },
      {
        title: "Instant summaries",
        text: "You receive a summary of each call by text or email, and urgent calls can be transferred to you.",
      },
    ],
    idealFor: [
      "Trades and home services who miss calls while on a job",
      "Clinics and salons with busy front desks",
      "Businesses that get calls outside opening hours",
      "Owners who want to stop paying for an answering service",
    ],
    faqs: [
      {
        question: "Does the AI voice agent sound like a robot?",
        answer:
          "No. It uses natural-sounding voices and understands normal conversation, so most callers simply experience a helpful receptionist.",
      },
      {
        question: "Can it transfer a call to me?",
        answer:
          "Yes. You choose which situations should be transferred, such as emergencies or existing customers, and the agent passes those calls straight to you.",
      },
      {
        question: "Can I keep my existing phone number?",
        answer:
          "Yes. Calls can be forwarded from your current number to the AI agent, all the time or only when you don't answer.",
      },
      {
        question: "What happens if the AI doesn't know an answer?",
        answer:
          "It takes the caller's details and question, lets them know someone will follow up, and sends you the message immediately.",
      },
    ],
    related: [
      "/services/missed-call-text-back",
      "/services/conversational-chat-bot",
      "/services/smart-website",
    ],
  },

  "/services/missed-call-text-back": {
    name: "Missed Call Text Back",
    steps: [
      {
        title: "A call is missed",
        text: "Whenever a call to your business number goes unanswered, the system detects it within seconds.",
      },
      {
        title: "An instant text goes out",
        text: "The caller automatically receives a friendly text from your business number asking how you can help.",
      },
      {
        title: "The conversation continues",
        text: "The customer replies by text, and you or the AI continue the conversation, answer questions and book the job.",
      },
      {
        title: "Everything is tracked",
        text: "Every missed call and text conversation is logged in one inbox so nothing slips through the cracks.",
      },
    ],
    idealFor: [
      "Plumbers, electricians, roofers and other trades on the tools all day",
      "Small teams without a full-time receptionist",
      "Businesses that rely on phone enquiries from Google",
      "Anyone who loses customers to competitors who answer first",
    ],
    faqs: [
      {
        question: "Why does missed call text back work?",
        answer:
          "Most people who reach voicemail don't leave a message and simply call the next business. An instant text keeps them talking to you instead.",
      },
      {
        question: "Does the text come from my business number?",
        answer:
          "Yes. The text is sent from your business line, so customers recognise you and can reply directly.",
      },
      {
        question: "Can I customise the message?",
        answer:
          "Yes. We write the message with you, and it can change based on time of day, for example a different message after hours.",
      },
      {
        question: "Does it work with my current phone system?",
        answer:
          "In most cases, yes. We can work with your existing number through call forwarding or provide a new tracked number.",
      },
    ],
    related: [
      "/services/ai-voice-agent",
      "/services/lead-reactivation",
      "/services/reputation-management",
    ],
  },

  "/services/conversational-chat-bot": {
    name: "Conversational Chatbot",
    steps: [
      {
        title: "Learn your business",
        text: "We train the chatbot on your services, pricing guidance, FAQs and booking rules.",
      },
      {
        title: "Add it everywhere",
        text: "The chatbot is placed on your website and can also answer Facebook Messenger, Instagram DMs and SMS from one inbox.",
      },
      {
        title: "Qualify and book",
        text: "It answers questions instantly, asks the right qualifying questions and books appointments into your calendar.",
      },
      {
        title: "Hand over when needed",
        text: "When a visitor needs a person, the conversation is passed to you with the full chat history.",
      },
    ],
    idealFor: [
      "Websites with traffic but few enquiries",
      "Businesses answering the same questions over and over",
      "Teams that can't reply to messages quickly during the day",
      "Companies getting enquiries on social media after hours",
    ],
    faqs: [
      {
        question: "How is this different from a basic website chat widget?",
        answer:
          "A basic widget waits for you to reply. Our conversational chatbot answers immediately using AI trained on your business and can book appointments without you.",
      },
      {
        question: "Which channels can the chatbot answer?",
        answer:
          "Your website chat, Facebook Messenger, Instagram DMs and SMS, all managed from one inbox.",
      },
      {
        question: "Can I see what the chatbot says to customers?",
        answer:
          "Yes. Every conversation is saved so you can review it, step in at any time and improve the answers.",
      },
      {
        question: "Will it give customers wrong information?",
        answer:
          "The chatbot only uses information you approve. If it isn't sure, it collects the customer's details and passes the question to you.",
      },
    ],
    related: [
      "/services/ai-voice-agent",
      "/services/smart-website",
      "/services/social-media-management",
    ],
  },

  "/services/reputation-management": {
    name: "Reputation Management",
    steps: [
      {
        title: "Automatic review requests",
        text: "After each job or appointment, customers receive a short text and email asking them to leave a Google review, with a direct link.",
      },
      {
        title: "Friendly reminders",
        text: "Customers who don't respond get a polite reminder, which increases the number of reviews you collect.",
      },
      {
        title: "Reply to every review",
        text: "New reviews are collected in one dashboard, and AI-assisted replies help you respond quickly and professionally.",
      },
      {
        title: "Catch problems early",
        text: "You are alerted as soon as a new review arrives, so you can respond to an unhappy customer quickly and put things right.",
      },
    ],
    idealFor: [
      "Businesses with fewer Google reviews than local competitors",
      "Service providers who forget to ask for reviews",
      "Companies that want to improve their Google Maps ranking",
      "Owners who want to respond to every review without the admin",
    ],
    faqs: [
      {
        question: "Why do Google reviews matter for my business?",
        answer:
          "Reviews are one of the strongest factors in Google Maps rankings, and most customers read reviews before choosing a local business. More recent, positive reviews mean more calls.",
      },
      {
        question: "Is it allowed to ask customers for reviews?",
        answer:
          "Yes. Google allows businesses to ask customers for reviews. We ask every customer the same way and never offer incentives in exchange for reviews.",
      },
      {
        question: "Can you remove bad reviews?",
        answer:
          "We can't delete genuine reviews, but we help you reply professionally and collect more positive reviews so one bad review has far less impact.",
      },
      {
        question: "Which review sites do you support?",
        answer:
          "We focus on Google reviews and can also request reviews on Facebook and other platforms that matter in your industry.",
      },
    ],
    related: [
      "/services/smart-website",
      "/services/missed-call-text-back",
      "/services/lead-reactivation",
    ],
  },

  "/services/social-media-management": {
    name: "Social Media Management",
    steps: [
      {
        title: "Plan your content",
        text: "We create a monthly content plan built around your services, seasonal offers and the questions your customers ask.",
      },
      {
        title: "Create and schedule",
        text: "We design posts and captions in your brand style and schedule them across Facebook, Instagram and other channels you use.",
      },
      {
        title: "Turn engagement into leads",
        text: "Comments and DMs are answered quickly, with automation that moves interested people towards a booking.",
      },
      {
        title: "Report and improve",
        text: "You get simple reporting on reach and enquiries, and we adjust the plan based on what performs best.",
      },
    ],
    idealFor: [
      "Owners who don't have time to post consistently",
      "Local businesses whose social pages look inactive",
      "Brands that want social media to bring in enquiries, not just likes",
      "Businesses preparing to run paid ads",
    ],
    faqs: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "Mainly Facebook and Instagram, plus Google Business Profile posts and other platforms where your customers are active.",
      },
      {
        question: "Do I need to approve posts before they go live?",
        answer:
          "You can. We share the content plan in advance so you can request changes before anything is published.",
      },
      {
        question: "How often will you post?",
        answer:
          "Posting frequency depends on your goals and plan. Consistency matters most, so we agree on a schedule we can keep every month.",
      },
      {
        question: "Can social media management bring in leads?",
        answer:
          "Yes. We pair content with fast replies to comments and DMs and clear calls to action, so followers turn into enquiries and bookings.",
      },
    ],
    related: [
      "/services/lead-generation",
      "/services/conversational-chat-bot",
      "/services/reputation-management",
    ],
  },

  "/services/lead-generation": {
    name: "Meta Ads Lead Generation",
    steps: [
      {
        title: "Define your ideal customer",
        text: "We agree your service area, best-value jobs and the customers you want more of, so the budget goes to the right people.",
      },
      {
        title: "Build the campaign",
        text: "We create the ad creative, copy and lead forms or landing pages for Facebook and Instagram.",
      },
      {
        title: "Instant follow-up",
        text: "Every new lead receives an immediate text and email, and the AI starts the conversation before the lead goes cold.",
      },
      {
        title: "Optimise every week",
        text: "We monitor cost per lead and lead quality, pause what doesn't work and scale what does.",
      },
    ],
    idealFor: [
      "Local service businesses that want a steady flow of new enquiries",
      "Businesses with a clear offer, such as a free quote or consultation",
      "Owners who have tried boosting posts without results",
      "Companies ready to follow up with leads quickly",
    ],
    faqs: [
      {
        question: "How much should I spend on Meta ads?",
        answer:
          "It depends on your area, industry and goals. We recommend a budget during your free consultation and start with an amount you're comfortable testing.",
      },
      {
        question: "Why do leads from Facebook ads often go cold?",
        answer:
          "Usually because nobody follows up fast enough. Our system contacts every new lead within seconds, which makes them far more likely to book.",
      },
      {
        question: "Do you create the ads for me?",
        answer:
          "Yes. We handle the targeting, ad design, copy, lead forms and ongoing optimisation.",
      },
      {
        question: "How soon will I get leads?",
        answer:
          "Most campaigns begin generating enquiries within the first few days of launch, then improve as we optimise.",
      },
    ],
    related: [
      "/services/lead-reactivation",
      "/services/social-media-management",
      "/services/missed-call-text-back",
    ],
  },
};
