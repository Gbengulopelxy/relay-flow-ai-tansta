import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    title: "Proven Track Record of Success",
    description:
      "Our platform has been successfully implemented in numerous businesses, helping them achieve better results with less effort.",
  },
  {
    title: "Tailored Solutions to Fit Your Needs",
    description:
      "We understand that every business is different. Our automation tools are fully customizable to meet your specific business requirements.",
  },
  {
    title: "Easy Integration and Support",
    description:
      "Our software integrates seamlessly with your existing systems, and our dedicated customer support team ensures smooth onboarding and ongoing assistance.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#1a1a1a] relative overflow-hidden">
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Why Choose Us?
        </h2>

        <div className="space-y-8">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-4">
              <div className="mt-1 flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
