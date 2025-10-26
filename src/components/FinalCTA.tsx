import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const FinalCTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="py-20 sm:py-32 md:py-40 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden scroll-snap-align-start"
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div
          className={`text-center space-y-10 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            If you're serious about growing your business and want a system that runs 24/7 
            — this is your moment.
          </h2>

          {/* CTA Button */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              {/* Gradient Glow Halo */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 rounded-lg blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300 scale-110 animate-gradient-sweep pointer-events-none" style={{backgroundSize: '200% 100%'}}></div>

              {/* Button */}
              <Button variant="cta" size="xl" asChild>
                <a href="https://calendly.com/flowai-10x/30min" target="_blank" rel="noopener noreferrer">
                  <span className="text-xl">👉</span> Book My Free Strategy Call
                </a>
              </Button>
            </div>

            {/* Subtext */}
            <p className="text-sm text-muted-foreground font-medium">
              Limited spots available each month
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
