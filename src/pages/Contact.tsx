import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Mail, Phone, Facebook, Linkedin, Instagram } from "lucide-react";

const Contact = () => {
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
                <EnquiryForm intro="We respond to every inquiry, day or night. Send your details and we'll be in touch shortly." />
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
