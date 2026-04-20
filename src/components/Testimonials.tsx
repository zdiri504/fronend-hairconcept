import { Star } from "lucide-react";

const testimonials = [
  { name: "James K.", rating: 5, text: "Best barbershop in town! The attention to detail is incredible. I've been coming here for over a year now.", avatar: "JK" },
  { name: "Michael R.", rating: 5, text: "Professional service every single time. The hot towel shave is a must-try experience.", avatar: "MR" },
  { name: "David S.", rating: 5, text: "Finally found my go-to barber. The atmosphere is premium and the cuts are always perfect.", avatar: "DS" },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">What Our Clients Say</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Testimonials</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-card rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
