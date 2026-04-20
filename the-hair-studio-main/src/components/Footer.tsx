import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="h-6 w-6" />
              <span className="text-xl font-serif font-bold">HairConcept</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Premium grooming experience since 2018. Where tradition meets modern style.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Opening Hours</h4>
            <div className="space-y-2 text-sm opacity-70">
              <p>Monday – Friday: 8AM – 9PM</p>
              <p>Saturday: 9AM – 8PM</p>
              <p>Sunday: 10AM – 6PM</p>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm opacity-70">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" /> 123 Style Street, NY 10001</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> (555) 123-4567</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" /> hello@hairconcept.com</p>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center hover:bg-background/10 transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-6 text-center text-sm opacity-50">
          © {new Date().getFullYear()} HairConcept. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
