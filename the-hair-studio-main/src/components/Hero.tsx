import heroImage from "@/assets/hero-barber.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center section-padding pt-24 md:pt-32">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="animate-fade-up text-sm font-semibold tracking-widest uppercase text-primary mb-4">
              Premium Grooming Experience
            </p>
            <h1 className="animate-fade-up font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
              A Breath of{" "}
              <span className="text-primary">Fresh Hair</span>
            </h1>
            <p className="animate-fade-up-delay text-lg text-muted-foreground mt-6 max-w-md leading-relaxed">
              Where tradition meets modern style. Experience the art of grooming at its finest with our expert barbers.
            </p>
            <div className="animate-fade-up-delay-2 flex flex-wrap gap-4 mt-8">
              <a
                href="#services"
                className="px-7 py-3.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Explore Services
              </a>
              <a
                href="#booking"
                className="px-7 py-3.5 border-2 border-foreground text-foreground rounded-lg font-semibold hover:bg-foreground hover:text-background transition-colors"
              >
                Book Appointment
              </a>
            </div>
          </div>

          <div className="animate-fade-up-delay relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Professional barber cutting hair in a premium barbershop"
                width={896}
                height={1024}
                className="w-full h-[400px] md:h-[520px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-lg px-5 py-3 border border-border">
              <p className="text-sm font-medium text-muted-foreground">Open Everyday</p>
              <p className="text-lg font-serif font-bold text-foreground">8AM – 9PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
