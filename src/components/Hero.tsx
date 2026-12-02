import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { useEffect, useState } from "react";

const HERO_VIDEO =
  "https://assets.cdn.filesafe.space/J1sPpI3JkavKf2BQnWg0/media/69ea42a0dddb92342c166960.mp4";

/**
 * The 1.6 MB background video is only loaded on larger screens, after the
 * page has loaded, and never for reduced-motion or data-saver users. On
 * phones it was the main cause of a slow Largest Contentful Paint.
 */
function useDeferredHeroVideo() {
  const [showVideo, setShowVideo] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (!wide || reducedMotion || saveData) return;

    const start = () => setShowVideo(true);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return showVideo;
}

export function Hero() {
  const showVideo = useDeferredHeroVideo();
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#111] via-[#1f1f1f] to-[#0b2a3a]">
        {showVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            className="object-cover w-full h-full opacity-80 animate-in fade-in duration-1000"
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl -mt-8 md:-mt-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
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
            <Link to="/contact">Book a free Consultation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
