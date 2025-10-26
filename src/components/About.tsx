import { useEffect, useRef, useState } from "react";

const About = () => {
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
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-32 px-4 sm:px-6 lg:px-8 bg-[hsl(0_0%_8.2%)] scroll-snap-align-start"
    >
      <div className="container mx-auto max-w-4xl">
        <div
          className={`text-center space-y-8 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          {/* Section Header */}
          <div className="space-y-4">
            <span className="inline-block text-xs sm:text-sm text-muted-foreground uppercase tracking-wider font-semibold">
              ABOUT
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Built for Businesses That Want to Scale Smart.
            </h2>
          </div>

          {/* Body Text */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed">
            At FlowAI.10X, we believe growth shouldn't be complicated. That's why we 
            build AI systems that handle your client flow, follow-ups, and booking — 
            so you can focus on what truly matters: scaling your business and delivering 
            results.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
