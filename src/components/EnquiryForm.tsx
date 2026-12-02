import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Link } from "@/lib/router-compat";

const SERVICES = [
  "Missed Call Text Back",
  "AI Voice Agent",
  "Smart Website",
  "Reputation Management",
  "Conversational Chat Bot",
  "Lead Reactivation",
];

interface EnquiryFormProps {
  heading?: string;
  intro?: string;
  submitLabel?: string;
}

/** Contact / consultation request form, shared by the home and contact pages. */
export function EnquiryForm({
  heading = "Contact us today",
  intro,
  submitLabel = "Send Message",
}: EnquiryFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service],
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "Contact us today",
      formData: {
        first_name: formData.get("firstName") as string,
        last_name: formData.get("lastName") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        "contact.services_of_interest": selectedServices.join(", "),
        "contact.inquiry_message": message,
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email",
        phone: "Phone",
        "contact.services_of_interest": "Services of Interest",
        "contact.inquiry_message": "Inquiry Message",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "tk_37e3b5bedb5c4ae6aeffd90c0e854bed",
      locationId: "J1sPpI3JkavKf2BQnWg0",
      sessionId: crypto.randomUUID(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
      },
    };

    fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        version: "2021-07-28",
      },
      body: JSON.stringify(trackingPayload),
    }).catch(() => {});

    // Simulate API call delay for UX
    await new Promise((resolve) => setTimeout(resolve, 800));

    toast({
      title: "Message Sent!",
      description:
        "We've received your inquiry and will get back to you shortly.",
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
    (e.target as HTMLFormElement).reset();
    setSelectedServices([]);
    setMessage("");
  };

  return (
    <>
      <h2 className={`text-2xl font-bold ${intro ? "mb-2" : "mb-6"}`}>
        {heading}
      </h2>
      {intro && <p className="text-sm text-muted-foreground mb-6">{intro}</p>}
      {isSubmitted ? (
        <div className="flex flex-col items-center justify-center py-8 text-center space-y-4 animate-in fade-in zoom-in duration-500">
          <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold">
            Thank you for submitting this form
          </h3>
          <p className="text-muted-foreground">
            We've received your inquiry and will get back to you shortly.
          </p>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => setIsSubmitted(false)}
          >
            Send Another Message
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          aria-label="Book a free consultation"
          name="enquiry"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                required
                placeholder="John"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                required
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+44 7700 000000"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Services of Interest</Label>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              data-custom-field="6tJ9u3vAAVw1tkIbOwj6"
            >
              {SERVICES.map((service) => (
                <div
                  key={service}
                  className="flex flex-row items-start space-x-3 space-y-0"
                >
                  <Checkbox
                    id={service}
                    checked={selectedServices.includes(service)}
                    onCheckedChange={() => toggleService(service)}
                  />
                  <Label
                    htmlFor={service}
                    className="text-sm font-normal cursor-pointer leading-none"
                  >
                    {service}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2" data-custom-field="E11YqeI8NPkgv841pUwY">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help you grow your business?"
              className="min-h-[120px]"
            />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              className="mt-1 h-4 w-4 accent-primary"
            />
            <Label
              htmlFor="consent"
              className="text-sm font-normal leading-snug text-muted-foreground"
            >
              I agree that Relay Flow AI may contact me about my enquiry and
              process my details as described in the{" "}
              <Link
                to="/privacy-policy"
                className="underline hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </Label>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : submitLabel}
          </Button>
        </form>
      )}
    </>
  );
}
