import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Showroom", href: "#showroom" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#" className="flex items-center gap-2 font-display font-extrabold text-xl tracking-tight text-foreground">
          <Zap className="text-primary" size={24} />
          ARENAS CT
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-display font-semibold text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors duration-200">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider px-6 py-2 hover:brightness-110 transition-all duration-200">
            Get a Quote
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-4 space-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block font-display font-semibold text-sm uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="block bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider px-6 py-2 text-center">
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
