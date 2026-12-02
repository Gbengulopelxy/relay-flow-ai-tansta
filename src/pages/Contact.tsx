import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Mail, Phone, Facebook, Linkedin, Instagram } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

const SERVICES = [
  "Missed Call Text Back",
  "AI Voice Agent",
  "Smart Website",
  "Reputation Management",
  "Conversational Chat Bot",
  "Lead Reactivation",
];

const Contact = () => {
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
    <div className="min-h-screen bg-background pt-24">
      <Navbar />
      <Reviews />

      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl mb-4">
                Get in Touch
              </h1>
              <p className="text-muted-foreground text-lg mb-6 max-w-[500px]">
                Ready to drive real business growth? Contact us today to learn
                how Relay Flow AI can help you increase revenue and scale
                effortlessly.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 mb-8 max-w-[500px]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary"></span>
                </span>
                <p className="text-sm font-medium text-foreground">
                  Open 24 hours for inquiries and consultation
                </p>
              </div>

              <div className="space-y-6 w-full max-w-sm">
                <div className="flex items-center justify-center lg:justify-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold">Email</h3>
                    <a
                      href="mailto:gbenga@relayflowai.net"
                      className="text-muted-foreground hover:text-primary"
                    >
                      gbenga@relayflowai.net
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold">Phone</h3>
                    <a
                      href="tel:+447700179444"
                      className="text-muted-foreground hover:text-primary"
                    >
                      +44 7700 179444
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
                  <a
                    href="https://www.facebook.com/profile.php?id=61570957714346"
                    target="_blank"
                    rel="me noopener"
                    className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Facebook className="h-6 w-6" />
                    <span className="sr-only">Facebook</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/gbenga-aduroja-4ba019149?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                    target="_blank"
                    rel="me noopener"
                    className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Linkedin className="h-6 w-6" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                  <a
                    href="https://www.instagram.com/relay_flow_ai/"
                    target="_blank"
                    rel="me noopener"
                    className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Instagram className="h-6 w-6" />
                    <span className="sr-only">Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-primary/20 to-transparent blur-lg opacity-50 transition duration-500"></div>
              <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl p-8">
                <h2 className="text-2xl font-bold mb-2">Contact us today</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  We respond to every inquiry, day or night. Send your details
                  and we'll be in touch shortly.
                </p>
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
                      We've received your inquiry and will get back to you
                      shortly.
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
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          required
                          placeholder="John"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          name="lastName"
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

                    <div
                      className="space-y-2"
                      data-custom-field="E11YqeI8NPkgv841pUwY"
                    >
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

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
