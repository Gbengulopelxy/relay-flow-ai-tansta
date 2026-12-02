import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";

export function Solution() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-[#1a1a1a] rounded-3xl overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row items-center">
            <div className="p-8 md:p-12 lg:p-16 flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                The Ultimate Solution to Conversion problem is Here
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Have you been searching for a solution to conversion? Look no
                further—our solution is tailored for you.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-medium"
              >
                <Link to="/contact">Book a free Demo Today</Link>
              </Button>
            </div>
            <div className="flex-1 w-full h-full min-h-[300px] md:min-h-[400px] relative">
              <img
                src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/qNPUk8OxQPReakBDHfcl/media/6857c6a7fcdab60c60e9968e.png"
                alt="AI Automation Dashboard"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
