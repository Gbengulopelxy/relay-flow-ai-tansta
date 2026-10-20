import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="object-cover w-full h-full opacity-80"
        >
          <source
            src="https://assets.cdn.filesafe.space/J1sPpI3JkavKf2BQnWg0/media/69ea42a0dddb92342c166960.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl -mt-8 md:-mt-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Custom Solutions For Small Scale Businesses
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both">
          Discover how our proven automation framework helps you convert more
          leads, follow up faster, and close deals while you sleep.
        </p>
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg shadow-primary/25 transition-transform hover:scale-105"
          >
            <Link to="/Contact">Book a free Consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
