import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <Reviews />

      <main className="flex-grow container mx-auto px-4 py-24 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">
          Effective Date: 12th April, 2026
        </p>

        <div className="space-y-8 text-foreground/80 leading-relaxed">
          <p>
            Relay Flow AI is committed to protecting and respecting your
            privacy. This Privacy Policy explains how we collect, use, and
            safeguard your personal data when you visit our website or interact
            with us.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              1. Information We Collect
            </h2>
            <p className="mb-2">
              We may collect and process the following personal data:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
            </ul>
            <p className="mt-2">
              This information is collected when you submit it through our
              contact forms or otherwise communicate with us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-2">We use your personal data to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Respond to your enquiries and provide requested information
              </li>
              <li>
                Send marketing communications via email and SMS (where permitted
                by law)
              </li>
              <li>Deliver and improve our services</li>
              <li>Process payments and transactions</li>
              <li>Monitor and analyse website usage</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              3. Legal Basis for Processing
            </h2>
            <p className="mb-2">We rely on the following legal bases:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Consent</strong> – for marketing communications
              </li>
              <li>
                <strong>Legitimate Interests</strong> – to respond to enquiries
                and improve our services
              </li>
              <li>
                <strong>Contractual Necessity</strong> – where processing is
                required to provide services
              </li>
            </ul>
            <p className="mt-2">
              You can withdraw consent at any time by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              4. Sharing Your Information
            </h2>
            <p className="mb-2">
              We may share your data with trusted third parties, including:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Payment processors such as Stripe and PayPal</li>
              <li>Analytics providers such as Google Analytics</li>
              <li>Service providers that help us operate our business</li>
            </ul>
            <p className="mt-2">
              All third parties are required to respect the security of your
              data and process it in accordance with applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              5. International Data Transfers
            </h2>
            <p>
              As we serve customers globally, your information may be
              transferred and processed outside the UK. Where this occurs, we
              ensure appropriate safeguards are in place, such as standard
              contractual clauses or equivalent protections.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              6. Cookies and Tracking Technologies
            </h2>
            <p className="mb-2">We use cookies and similar technologies to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Improve user experience</li>
              <li>Analyse website traffic</li>
              <li>Support marketing efforts</li>
            </ul>
            <p className="mt-2">
              Analytics and marketing cookies (such as Google Analytics) are
              only set if you click &ldquo;Accept&rdquo; in our cookie banner.
              If you reject them, or make no choice, only cookies that are
              strictly necessary for the site to work are used. You can change
              your choice at any time using the &ldquo;Cookie settings&rdquo;
              link in the website footer, or through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              7. Data Retention
            </h2>
            <p>
              We retain personal data only for as long as necessary to fulfil
              the purposes outlined in this policy, including legal, accounting,
              or reporting requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              8. Your Rights
            </h2>
            <p className="mb-2">
              Under UK data protection law, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict processing</li>
              <li>Withdraw consent at any time</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              9. Data Security
            </h2>
            <p>
              We implement appropriate technical and organisational measures to
              protect your personal data from unauthorised access, loss, or
              misuse.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              10. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or your data,
              please contact:{" "}
              <a
                href="mailto:gbenga@relayflowai.net"
                className="text-primary hover:underline"
              >
                gbenga@relayflowai.net
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              11. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated effective date.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
