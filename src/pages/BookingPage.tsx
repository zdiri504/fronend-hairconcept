import { FormEvent, useEffect, useState } from "react";
import {
  BookingPayload,
  createBooking,
  getAvailableSlots,
  getBarbers,
} from "@/services/bookingService";
import { getCatalog } from "@/services/catalogService";
import { Barber, Service } from "@/services/mockData";

type BookingForm = BookingPayload & {
  customerName: string;
  email: string;
};

const BookingPage = () => {
  const [catalog, setCatalog] = useState<Service[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [slots, setSlots] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<BookingForm>({
    customerName: "",
    email: "",
    serviceId: "",
    date: "",
    slot: "",
    barberId: "",
    note: "",
  });

  useEffect(() => {
    const load = async () => {
      const [services, barbersData] = await Promise.all([getCatalog(), getBarbers()]);
      setCatalog(services);
      setBarbers(barbersData as Barber[]);
      setForm((previous) => ({
        ...previous,
        serviceId: services[0]?.id ?? "",
      }));
    };
    void load();
  }, []);

  useEffect(() => {
    const loadSlots = async () => {
      if (!form.date) {
        setSlots([]);
        return;
      }
      const available = await getAvailableSlots(form.date);
      setSlots(available);
      setForm((previous) => ({
        ...previous,
        slot: available[0] ?? "",
      }));
    };
    void loadSlots();
  }, [form.date]);

  const validate = () => {
    if (form.customerName.trim().length < 2) {
      return "Le nom est requis.";
    }
    if (!form.email.includes("@")) {
      return "Veuillez saisir un email valide.";
    }
    if (!form.serviceId || !form.date || !form.slot) {
      return "Veuillez compléter service, date et créneau.";
    }
    return "";
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitted(false);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const run = async () => {
      await createBooking({
        serviceId: form.serviceId,
        date: form.date,
        slot: form.slot,
        barberId: form.barberId || undefined,
        note: form.note,
      });
      setSubmitted(true);
    };

    void run();
  };

  return (
    <main className="section-padding pt-28 pb-16">
      <div className="mb-8 max-w-2xl space-y-3">
        <h1 className="text-4xl font-bold">Booking</h1>
        <p className="text-muted-foreground">
          Sélectionnez votre service, votre coiffeur et votre créneau disponible.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-2xl border border-border bg-card p-6 md:grid-cols-2"
      >
        <label className="space-y-2 md:col-span-1">
          <span className="text-sm font-medium">Nom complet</span>
          <input
            required
            value={form.customerName}
            onChange={(event) =>
              setForm((previous) => ({ ...previous, customerName: event.target.value }))
            }
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
            placeholder="John Doe"
          />
        </label>

        <label className="space-y-2 md:col-span-1">
          <span className="text-sm font-medium">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((previous) => ({ ...previous, email: event.target.value }))
            }
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
            placeholder="john@email.com"
          />
        </label>

        <label className="space-y-2 md:col-span-1">
          <span className="text-sm font-medium">Date</span>
          <input
            required
            type="date"
            value={form.date}
            onChange={(event) =>
              setForm((previous) => ({ ...previous, date: event.target.value }))
            }
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
          />
        </label>

        <label className="space-y-2 md:col-span-1">
          <span className="text-sm font-medium">Créneau disponible</span>
          <select
            required
            value={form.slot}
            onChange={(event) =>
              setForm((previous) => ({ ...previous, slot: event.target.value }))
            }
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
          >
            <option value="">Choisir un créneau</option>
            {slots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium">Service / Forfait</span>
          <select
            value={form.serviceId}
            onChange={(event) =>
              setForm((previous) => ({ ...previous, serviceId: event.target.value }))
            }
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
          >
            {catalog.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} — €{item.price} / {item.duration} min
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium">Coiffeur (optionnel)</span>
          <select
            value={form.barberId}
            onChange={(event) =>
              setForm((previous) => ({ ...previous, barberId: event.target.value }))
            }
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
          >
            <option value="">Sans préférence</option>
            {barbers.map((barber) => (
              <option key={barber.id} value={barber.id}>
                {barber.name} — {barber.specialty}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium">Note (optionnel)</span>
          <textarea
            rows={4}
            value={form.note}
            onChange={(event) => setForm((previous) => ({ ...previous, note: event.target.value }))}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 transition focus:ring"
            placeholder="Ex: contour barbe plus net"
          />
        </label>

        <div className="md:col-span-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Confirmer la réservation
          </button>
          {error && <p className="text-sm text-destructive">{error}</p>}
          {submitted && (
            <p className="text-sm text-primary">Rendez-vous confirmé. Un email de confirmation sera envoyé.</p>
          )}
        </div>
      </form>
    </main>
  );
};

export default BookingPage;
