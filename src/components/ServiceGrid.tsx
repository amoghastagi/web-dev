import { Layers, Paintbrush, Wrench, Home, Frame } from "lucide-react";

const services = [
  { icon: Layers, title: "Flooring & Tile", desc: "Ceramic, carpet, hardwood — precision installed for lasting beauty." },
  { icon: Paintbrush, title: "Paint & Drywall", desc: "Flawless finishes and seamless walls, every single time." },
  { icon: Wrench, title: "Plumbing & Electrical", desc: "Licensed general plumbing and electrical for full-home systems." },
  { icon: Home, title: "Roofing & Siding", desc: "Complete exterior protection built to withstand the elements." },
  { icon: Frame, title: "Framing & Concrete", desc: "Structural excellence from foundation to frame." },
];

const ServiceGrid = () => {
  return (
    <section id="services" className="section-charcoal py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-display font-bold text-xs uppercase tracking-[0.2em] text-primary mb-3 block">What We Do</span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-foreground">
            ONE-STOP SHOP
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group border-2 border-border bg-background/50 p-8 hover:border-primary transition-all duration-200 ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <s.icon className="text-primary mb-5" size={36} strokeWidth={1.5} />
              <h3 className="font-display font-bold text-lg uppercase tracking-wide text-foreground mb-2">{s.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;
