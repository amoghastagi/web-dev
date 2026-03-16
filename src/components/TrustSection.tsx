import { Shield, Award, Zap } from "lucide-react";

const badges = [
  { icon: Shield, title: "Licensed & Insured", desc: "Fully licensed general contractor with comprehensive insurance coverage." },
  { icon: Award, title: "General Contractor Expertise", desc: "Years of experience managing large-scale residential renovations." },
  { icon: Zap, title: "One-Stop Shop", desc: "Every trade under one roof — no juggling multiple contractors." },
];

const TrustSection = () => (
  <section className="section-black py-20">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
        {badges.map((b) => (
          <div key={b.title} className="border-2 border-border p-8 text-center hover:border-primary transition-colors duration-200">
            <b.icon className="text-primary mx-auto mb-4" size={40} strokeWidth={1.5} />
            <h3 className="font-display font-bold text-base uppercase tracking-wider text-foreground mb-2">{b.title}</h3>
            <p className="font-body text-sm text-muted-foreground">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustSection;
