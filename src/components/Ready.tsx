import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";

export function Ready() {
  return (
    <section className="py-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 w-full">
            <img
              loading="lazy"
              decoding="async"
              src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/qNPUk8OxQPReakBDHfcl/media/6857c6a7fcdab60c60e9968e.png"
              alt="Ready to Get Started"
              className="rounded-3xl shadow-2xl w-full object-cover"
            />
          </div>
          <div className="flex-1 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed">
              Don't wait to block the revenue leakage in your business. Get
              started today and experience the difference with our powerful
              tool.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-medium"
            >
              <Link to="/contact">Free Consultation</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
