import { Link } from "react-router-dom";
import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Clock3 } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="mt-16 border-t border-border bg-gradient-to-b from-card to-background section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Scissors className="h-6 w-6 text-primary" />
              <span className="text-2xl font-serif font-bold">HairConcept</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Premium grooming experience where classic barber culture meets modern style and precision.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary/60 hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><Link to="/" className="transition hover:text-primary">Home</Link></p>
              <p><Link to="/services" className="transition hover:text-primary">Services</Link></p>
              <p><Link to="/shop" className="transition hover:text-primary">Shop</Link></p>
              <p><Link to="/contact" className="transition hover:text-primary">Contact</Link></p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Opening Hours</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Clock3 className="h-4 w-4 shrink-0" /> Monday – Friday: 8:00 – 21:00</p>
              <p>Saturday: 9:00 – 20:00</p>
              <p>Sunday: 10:00 – 18:00</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" /> 123 Style Street, NY 10001</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> (555) 123-4567</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" /> hello@hairconcept.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} HairConcept. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
