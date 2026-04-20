import { FormEvent, useState } from "react";
import { MapPin, Phone, Mail, Clock3 } from "lucide-react";

const Contact = () => {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSent(true);
    event.currentTarget.reset();
  };

  return (
    <main className="section-padding pt-28 pb-16">
      <div className="mb-10 max-w-2xl space-y-4">
        <h1 className="text-4xl font-bold">Contact</h1>
        <p className="text-muted-foreground">
          Une question, un besoin spécifique ou une demande pro ? Écrivez-nous, nous répondons rapidement.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-border bg-card p-6"
        >
          <label className="block space-y-2">
            <span className="text-sm font-medium">Nom</span>
            <input
              required
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
              placeholder="Votre nom"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Email</span>
            <input
              required
              type="email"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
              placeholder="vous@email.com"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Message</span>
            <textarea
              required
              rows={5}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
              placeholder="Décrivez votre demande"
            />
          </label>

          <button
            type="submit"
            className="rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Envoyer
          </button>

          {isSent && <p className="text-sm text-primary">Message envoyé, merci !</p>}
        </form>

        <section className="space-y-4 rounded-xl border border-border bg-card p-6">
          <h2 className="text-2xl font-semibold">Informations</h2>

          <div className="space-y-3 text-muted-foreground">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-primary" />
              24 Rue des Barbiers, 75011 Paris
            </p>
            <p className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-primary" />
              +33 1 23 45 67 89
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-primary" />
              contact@hairconcept.fr
            </p>
            <p className="flex items-start gap-3">
              <Clock3 className="mt-0.5 h-5 w-5 text-primary" />
              Lun-Sam: 09:00 - 20:00
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
