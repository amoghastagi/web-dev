import { Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with gold overlay */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Luxury home remodel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>

      {/* Lightning bolt watermark */}
      <Zap className="absolute right-10 top-1/2 -translate-y-1/2 text-primary/5" size={500} strokeWidth={1} />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 border border-primary/30 bg-primary/10 px-4 py-1.5 mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <Zap size={14} className="text-primary" />
          <span className="font-display font-bold text-xs uppercase tracking-[0.2em] text-primary">West Columbia, SC</span>
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl leading-[1.05] mb-6 text-foreground opacity-0 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          YOUR COMPLETE HOME<br />
          <span className="text-gold-gradient">TRANSFORMATION</span> EXPERTS
        </h1>

        <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-slide-up" style={{ animationDelay: "0.35s" }}>
          From Flooring to Roofing, We Bring Elite Craftsmanship to Every Square Inch.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-slide-up" style={{ animationDelay: "0.5s" }}>
          <a href="#contact" className="bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider px-10 py-4 hover:brightness-110 transition-all duration-200">
            Start Your Project
          </a>
          <a href="#showroom" className="border border-foreground/20 text-foreground font-display font-bold text-sm uppercase tracking-wider px-10 py-4 hover:border-primary hover:text-primary transition-all duration-200">
            View Our Work
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
