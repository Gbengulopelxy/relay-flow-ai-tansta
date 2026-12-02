import { CheckCircle2, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { BUSINESS } from "@/lib/seo";

const points = [
  "A free, no-pressure strategy call",
  "See exactly where you're losing leads",
  "No obligation, no automatic charges",
];

/** Homepage booking section: a clear "book" call to action with a real form. */
export function BookConsultation() {
  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="py-24 bg-muted/30"
    >
      <div className="container mx-auto px-4 max-w-6xl grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <h2
            id="book-heading"
            className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
          >
            Book a Free Consultation
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Tell us about your business and we'll show you how to stop missing
            calls, follow up faster and book more jobs on autopilot.
          </p>
          <ul className="space-y-3 mb-8">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${BUSINESS.phone}`}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            <Phone className="h-5 w-5" />
            Prefer to talk? Call {BUSINESS.phoneDisplay}
          </a>
        </div>
        <div className="rounded-2xl border border-border/50 bg-card shadow-xl p-8">
          <EnquiryForm
            heading="Request your free consultation"
            submitLabel="Book My Free Consultation"
          />
        </div>
      </div>
    </section>
  );
}
