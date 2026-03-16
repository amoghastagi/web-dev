import { Zap } from "lucide-react";

const Footer = () => (
  <footer className="bg-background border-t border-border py-12">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2 font-display font-extrabold text-lg tracking-tight text-foreground">
        <Zap className="text-primary" size={20} />
        ARENAS CT
      </div>
      <p className="font-body text-sm text-muted-foreground text-center">
        West Columbia, SC & Surrounding Areas · Licensed & Insured General Contractor
      </p>
      <p className="font-body text-xs text-muted-foreground">
        © {new Date().getFullYear()} Arenas Ct. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
