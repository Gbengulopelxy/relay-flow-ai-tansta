import { useEffect } from "react";

export const Reviews = () => {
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
    <section className="py-20 bg-muted/30">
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
