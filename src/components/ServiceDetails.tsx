import { Link } from "@/lib/router-compat";
import { CheckCircle2, ChevronDown, ArrowRight } from "lucide-react";
import {
  SERVICE_DETAILS,
  SERVICE_LINKS,
} from "@/components/service-details-data";

/**
 * Page-specific "How it works", "Who it's for", FAQs and related services.
 * Rendered on the server so Google sees unique content on every service page.
 */
export const ServiceDetails = ({ path }: { path: string }) => {
  const d = SERVICE_DETAILS[path];
  if (!d) return null;

  return (
    <>
      <section className="py-20 bg-gray-50" aria-labelledby="how-it-works">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2
            id="how-it-works"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center"
          >
            How {d.name} Works
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
            A simple, done-for-you process from setup to results.
          </p>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {d.steps.map((step, i) => (
              <li
                key={step.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold mb-4">
                  {i + 1}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 bg-white" aria-labelledby="ideal-for">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2
            id="ideal-for"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center"
          >
            Who {d.name} Is For
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {d.idealFor.map((item) => (
              <li key={item} className="flex gap-3 text-gray-700 font-medium">
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="service-faq">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2
            id="service-faq"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center"
          >
            {d.name} FAQs
          </h2>
          <div className="space-y-4">
            {d.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white rounded-xl border border-gray-200 p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                  <h3 className="text-lg">{faq.question}</h3>
                  <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-labelledby="related-services">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2
            id="related-services"
            className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center"
          >
            Related Services
          </h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {d.related.map((href) => (
              <li key={href}>
                <Link
                  to={href}
                  className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 p-5 font-semibold text-gray-900 hover:border-primary hover:text-primary transition-colors"
                >
                  {SERVICE_LINKS[href]}
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8">
            <Link
              to="/services"
              className="text-primary font-semibold hover:underline"
            >
              View all services
            </Link>
          </p>
        </div>
      </section>
    </>
  );
};
