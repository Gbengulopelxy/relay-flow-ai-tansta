import { useEffect } from "react";
import { Star } from "lucide-react";
import { Link } from "@/lib/router-compat";

/**
 * Full reviews widget. Render it on the HOMEPAGE ONLY.
 *
 * Google merges iframe content into the page it indexes. This widget adds
 * ~1,500 identical words, so when it sat on every page it made up ~70% of each
 * one and Google rejected pages as duplicates of each other ("Duplicate,
 * Google chose different canonical than user"). Other pages use <Reviews />.
 */
export const ReviewsWidget = () => {
  useEffect(() => {
    // Check if script is already added to prevent duplicates
    if (
      !document.querySelector(
        'script[src="https://reputationhub.site/reputation/assets/review-widget.js"]',
      )
    ) {
      const script = document.createElement("script");
      script.src =
        "https://reputationhub.site/reputation/assets/review-widget.js";
      script.type = "text/javascript";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section id="reviews" className="scroll-mt-32 py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. See how we've helped businesses
            like yours grow and automate their operations.
          </p>
        </div>
        <div className="max-w-6xl mx-auto overflow-hidden rounded-xl bg-background shadow-sm border">
          <iframe
            className="lc_reviews_widget"
            src="https://reputationhub.site/reputation/widgets/review_widget/J1sPpI3JkavKf2BQnWg0"
            frameBorder="0"
            scrolling="no"
            style={{ minWidth: "100%", width: "100%", minHeight: "500px" }}
            title="Customer Reviews"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

/** Short rating strip that links to the full reviews on the homepage. */
export const Reviews = () => (
  <section className="py-12 bg-muted/30">
    <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
      <div className="flex gap-1" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-lg font-semibold text-gray-900">
        Rated 5.0 from 11 client reviews
      </p>
      <Link
        to="/#reviews"
        className="font-semibold text-primary hover:underline"
      >
        Read our reviews
      </Link>
    </div>
  </section>
);
