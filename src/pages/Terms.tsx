import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "@/lib/router-compat";

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. About these terms",
    body: [
      "These Terms of Service govern your use of relayflowai.net and any enquiry you make through it. Relay Flow AI is based in the United Kingdom. By using this website you agree to these terms.",
      "The specific scope, price and duration of any service we provide are set out in a separate proposal or agreement with you. If that agreement conflicts with these terms, the agreement takes priority.",
    ],
  },
  {
    title: "2. Our services",
    body: [
      "We provide AI automation and marketing services for businesses, including AI voice agents, missed call text back, websites, chatbots, reputation management, lead reactivation, social media management and lead generation.",
      "Information on this website, including the revenue calculator, is for general guidance only. Results vary by business and are not guaranteed.",
    ],
  },
  {
    title: "3. Free trials",
    body: [
      "Where we offer a free trial, its length and what it includes are confirmed with you in writing before it starts. There is no automatic charge when a trial ends; continuing is your choice.",
    ],
  },
  {
    title: "4. Your responsibilities",
    body: [
      "You agree to give us accurate information, to use our services lawfully, and to have the right to any content, contact lists or data you ask us to use, including any consent needed to contact your customers by phone, SMS or email.",
    ],
  },
  {
    title: "5. Intellectual property",
    body: [
      "The content, design and branding of this website belong to Relay Flow AI or its licensors. You may not copy or reuse them without our permission.",
    ],
  },
  {
    title: "6. Third-party services",
    body: [
      "Our services may rely on third-party platforms such as telephony, messaging, advertising and social media providers. Their own terms apply, and we are not responsible for their availability or changes.",
    ],
  },
  {
    title: "7. Liability",
    body: [
      "Nothing in these terms limits liability that cannot be limited by law. Otherwise, we are not liable for indirect or consequential losses, such as lost profits, arising from use of this website.",
    ],
  },
  {
    title: "8. Privacy",
    body: ["How we handle personal data is explained in our Privacy Policy."],
  },
  {
    title: "9. Changes and governing law",
    body: [
      "We may update these terms from time to time; the latest version will always be on this page. These terms are governed by the laws of England and Wales.",
    ],
  },
];

const Terms = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-24 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Terms of Service
        </h1>
        <p className="text-muted-foreground mb-12">
          Effective Date: 2nd December, 2026
        </p>

        <div className="space-y-8 text-foreground/80 leading-relaxed">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                {section.title}
              </h2>
              {section.body.map((p) => (
                <p key={p} className="mb-3">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              10. Contact
            </h2>
            <p>
              Questions about these terms? Email{" "}
              <a
                href="mailto:gbenga@relayflowai.net"
                className="text-primary hover:underline"
              >
                gbenga@relayflowai.net
              </a>{" "}
              or see our{" "}
              <Link
                to="/privacy-policy"
                className="text-primary hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
