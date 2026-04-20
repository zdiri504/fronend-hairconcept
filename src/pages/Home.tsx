import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-barber.jpg";
import { useAuth } from "@/context/AuthContext";
import { promoItems } from "@/services/siteData";

const Home = () => {
  const { user } = useAuth();

  return (
    <main className={`${user ? "pt-24" : "pt-8"} pb-16`}>
      <section className="section-padding grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            Modern Men Grooming Experience
          </span>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Barbering de précision dans une ambiance premium.
          </h1>
          <p className="max-w-xl text-muted-foreground md:text-lg">
            HairConcept propose un service sur mesure : coupes modernes, barbe sculptée et conseils style dans un cadre sombre, élégant et professionnel.
          </p>
          <div className="flex flex-wrap gap-3">
            {user ? (
              <>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  Réserver maintenant
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 font-semibold text-foreground transition hover:border-primary/40"
                >
                  Voir nos services
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/auth/login"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/auth/register"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 font-semibold text-foreground transition hover:border-primary/40"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card/40 shadow-2xl">
          <img
            src={heroImage}
            alt="Barber working"
            className="h-full min-h-[320px] w-full object-cover transition duration-500 hover:scale-105"
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="mb-8 flex items-center gap-3">
          <CalendarClock className="h-5 w-5 text-primary" />
          <h2 className="text-3xl font-semibold">Promotions du moment</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {promoItems.map((promo) => (
            <article
              key={promo.id}
              className="hover-card-effect rounded-xl border border-border bg-card p-5"
            >
              <h3 className="mb-2 text-xl font-semibold">{promo.title}</h3>
              <p className="text-muted-foreground">{promo.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
