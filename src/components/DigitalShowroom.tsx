import { useState } from "react";
import interior1 from "@/assets/showroom-interior-1.jpg";
import interior2 from "@/assets/showroom-interior-2.jpg";
import interior3 from "@/assets/showroom-interior-3.jpg";
import exterior1 from "@/assets/showroom-exterior-1.jpg";
import exterior2 from "@/assets/showroom-exterior-2.jpg";
import exterior3 from "@/assets/showroom-exterior-3.jpg";

const interiorImages = [
  { src: interior1, label: "Luxury Bathroom Remodel" },
  { src: interior2, label: "Modern Kitchen Renovation" },
  { src: interior3, label: "Living Room Transformation" },
];
const exteriorImages = [
  { src: exterior1, label: "Full Siding & Porch Upgrade" },
  { src: exterior2, label: "Stone Exterior & Roofing" },
  { src: exterior3, label: "Concrete & Garage Renovation" },
];

type Tab = "interior" | "exterior";

const DigitalShowroom = () => {
  const [tab, setTab] = useState<Tab>("interior");
  const images = tab === "interior" ? interiorImages : exteriorImages;

  return (
    <section id="showroom" className="section-black py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="font-display font-bold text-xs uppercase tracking-[0.2em] text-primary mb-3 block">Portfolio</span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-foreground mb-8">
            DIGITAL SHOWROOM
          </h2>

          <div className="inline-flex border border-border">
            {(["interior", "exterior"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`font-display font-bold text-xs uppercase tracking-[0.15em] px-8 py-3 transition-all duration-200 ${
                  tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "interior" ? "Interior Remodels" : "Exterior Upgrades"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {images.map((img) => (
            <div key={img.label} className="group relative overflow-hidden aspect-[4/3]">
              <img src={img.src} alt={img.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-all duration-300 flex items-end">
                <span className="font-display font-bold text-sm uppercase tracking-wider text-foreground p-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DigitalShowroom;
