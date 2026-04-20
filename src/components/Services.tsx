import { Scissors, SprayCan, Palette, Package } from "lucide-react";

const services = [
  { icon: Scissors, title: "Haircut", price: "$35", duration: "45 min", description: "Classic and modern cuts tailored to your style by our expert barbers." },
  { icon: SprayCan, title: "Beard Trim", price: "$25", duration: "30 min", description: "Precision beard shaping and grooming for the perfect look." },
  { icon: Palette, title: "Hair Coloring", price: "$60", duration: "90 min", description: "Professional coloring services from subtle highlights to bold changes." },
  { icon: Package, title: "Full Package", price: "$85", duration: "120 min", description: "Complete grooming: haircut, beard trim, hot towel shave, and styling." },
];

const Services = () => {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Our Services</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-card rounded-2xl p-6 border border-border hover-card-effect cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <s.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground">{s.title}</h3>
              <div className="flex items-center gap-3 mt-2 mb-3">
                <span className="text-2xl font-bold text-primary">{s.price}</span>
                <span className="text-sm text-muted-foreground">• {s.duration}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
