import { useState } from "react";
import { Zap, Send } from "lucide-react";
import { toast } from "sonner";

const ProjectScopingForm = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", location: "", budget: "", timeline: "", details: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Project request submitted! We'll be in touch shortly.");
    setForm({ name: "", email: "", phone: "", service: "", location: "", budget: "", timeline: "", details: "" });
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [field]: e.target.value }));

  const inputClass = "w-full bg-background border-2 border-border text-foreground font-body text-sm px-4 py-3 focus:border-primary focus:outline-none transition-colors placeholder:text-muted-foreground";
  const selectClass = inputClass + " appearance-none";
  const labelClass = "font-display font-bold text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2 block";

  return (
    <section id="contact" className="section-charcoal py-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <span className="font-display font-bold text-xs uppercase tracking-[0.2em] text-primary mb-3 block">Get Started</span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-foreground">
            PROJECT SCOPING
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="border-2 border-border bg-background p-8 md:p-12 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={18} className="text-primary" />
            <span className="font-display font-bold text-sm uppercase tracking-wider text-foreground">Tell Us About Your Project</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Full Name</label>
              <input type="text" required value={form.name} onChange={update("name")} placeholder="John Doe" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input type="email" required value={form.email} onChange={update("email")} placeholder="john@email.com" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input type="tel" value={form.phone} onChange={update("phone")} placeholder="(803) 555-0000" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Service Requested</label>
              <select required value={form.service} onChange={update("service")} className={selectClass}>
                <option value="">Select a Service</option>
                <option>Flooring & Tile</option>
                <option>Paint & Drywall</option>
                <option>Plumbing & Electrical</option>
                <option>Roofing & Siding</option>
                <option>Framing & Concrete</option>
                <option>Full Home Remodel</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Project Location</label>
              <select required value={form.location} onChange={update("location")} className={selectClass}>
                <option value="">Select Area</option>
                <option>West Columbia</option>
                <option>Columbia</option>
                <option>Lexington</option>
                <option>Irmo</option>
                <option>Cayce</option>
                <option>Other Surrounding Area</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Estimated Budget</label>
              <select required value={form.budget} onChange={update("budget")} className={selectClass}>
                <option value="">Select Budget Range</option>
                <option>$5,000 – $15,000</option>
                <option>$15,000 – $30,000</option>
                <option>$30,000+</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Timeline</label>
            <div className="flex flex-wrap gap-2">
              {["ASAP", "Within 3 Months", "Just Planning"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, timeline: t }))}
                  className={`font-display font-bold text-xs uppercase tracking-wider px-6 py-3 border-2 transition-all duration-200 ${
                    form.timeline === t ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={labelClass}>Project Details (Optional)</label>
            <textarea value={form.details} onChange={update("details")} rows={3} placeholder="Describe your vision..." className={inputClass + " resize-none"} />
          </div>

          <button type="submit" className="w-full bg-primary text-primary-foreground font-display font-bold text-sm uppercase tracking-wider px-8 py-4 hover:brightness-110 transition-all duration-200 flex items-center justify-center gap-2">
            <Send size={16} />
            Submit Project Request
          </button>
        </form>
      </div>
    </section>
  );
};

export default ProjectScopingForm;
