import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";

const Blog = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      <SEO
        title="Blog & Insights | RelayFlow AI"
        description="Latest insights, guides, and strategies on business automation, AI voice agents, and revenue protection."
        canonicalUrl="https://relayflowai.net/blog"
      />
      <Navbar />
      <Reviews />

      <section className="py-12 md:py-20 bg-muted/30">
        <div className="container px-4 md:px-6 max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            Insights & Strategies
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover how modern businesses are using AI automation to capture
            every lead and scale operations effortlessly.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4 md:px-6 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Article 1 */}
            <Link
              to="/blog/missed-calls"
              className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://vibe.filesafe.space/1775934324256015086/assets/c64bea19-cc18-4222-a8e8-4f42ba4f2322.png"
                  alt="Missed Calls"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="text-sm font-semibold text-primary mb-3">
                  Business Automation
                </div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  The Hidden Cost of Missed Calls: How Small Businesses Are
                  Losing Millions
                </h2>
                <p className="text-muted-foreground mb-6 flex-1 line-clamp-3">
                  Discover how small-to-medium businesses in the UK and US are
                  losing hundreds of thousands annually to missed calls, and how
                  RelayFlow AI provides the ultimate revenue-protection
                  solution.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Read Article{" "}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Article 2 */}
            <Link
              to="/blog/smart-websites"
              className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://vibe.filesafe.space/1775934324256015086/assets/a263999f-2648-4e9f-9520-458edb26a740.png"
                  alt="Smart Websites"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="text-sm font-semibold text-primary mb-3">
                  Digital Strategy
                </div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  The Death of the Brochure Website: Why You Need a Smart
                  Website
                </h2>
                <p className="text-muted-foreground mb-6 flex-1 line-clamp-3">
                  Traditional websites are dead. Learn why your business needs a
                  Smart Website powered by AI to rank high on Google, capture
                  leads effortlessly, and automate your backend.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Read Article{" "}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Article 3 */}
            <Link
              to="/blog/local-seo"
              className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://vibe.filesafe.space/1775934324256015086/assets/bcc01e42-2bf9-41ea-9460-e41fdbb4f575.png"
                  alt="Local SEO"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="text-sm font-semibold text-primary mb-3">
                  Local SEO & Growth
                </div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Why SEO Matters So Much for Local Businesses
                </h2>
                <p className="text-muted-foreground mb-6 flex-1 line-clamp-3">
                  Discover why local SEO is the ultimate growth engine for UK
                  and US small businesses. Stop hiding on page two of Google and
                  start dominating your local market.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Read Article{" "}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Article 4 */}
            <Link
              to="/blog/memory-vs-systems"
              className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://vibe.filesafe.space/1775934324256015086/assets/c161c0a2-43cc-487e-a443-6b15cc8c2868.png"
                  alt="Memory vs Systems"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="text-sm font-semibold text-primary mb-3">
                  Business Strategy
                </div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Depending on Memory is Not a Business Strategy
                </h2>
                <p className="text-muted-foreground mb-6 flex-1 line-clamp-3">
                  Why relying on your memory to run your business is a massive
                  risk. Learn how automated systems protect your revenue while
                  your memory loses it.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Read Article{" "}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Article 5 */}
            <Link
              to="/blog/what-does-a-web-designer-do"
              className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://vibe.filesafe.space/1775934324256015086/assets/7262179c-62cb-4d41-818f-4c321e3ae91d.png"
                  alt="What a Web Designer Does"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="text-sm font-semibold text-primary mb-3">
                  Web Design & Strategy
                </div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  What Exactly Does a Web Designer Do?
                </h2>
                <p className="text-muted-foreground mb-6 flex-1 line-clamp-3">
                  Discover what a web designer actually does beyond making
                  things look pretty, and why your business needs a professional
                  to turn your website into a revenue engine.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Read Article{" "}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
