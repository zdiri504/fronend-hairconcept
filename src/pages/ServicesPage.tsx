import { useEffect, useMemo, useState } from "react";
import { Clock3, Scissors } from "lucide-react";
import { getCatalog } from "@/services/catalogService";
import { Service } from "@/services/mockData";

const ServicesPage = () => {
  const [items, setItems] = useState<Service[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await getCatalog();
      setItems(data);
    };
    void load();
  }, []);

  const services = useMemo(
    () => items.filter((item) => item.kind === "service"),
    [items],
  );

  const packages = useMemo(
    () => items.filter((item) => item.kind === "package"),
    [items],
  );

  const renderCard = (item: Service) => (
    <article
      key={item.id}
      className="group rounded-xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{item.name}</h2>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground">
            <Clock3 className="h-4 w-4" />
            {item.duration} min
          </p>
        </div>
        <span className="rounded-md bg-primary/15 px-3 py-1 text-sm font-semibold text-primary">
          €{item.price}
        </span>
      </div>
      <p className="mb-4 text-muted-foreground">{item.description}</p>
      <button className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium transition group-hover:border-primary/40 group-hover:text-primary">
        <Scissors className="h-4 w-4" />
        Choisir
      </button>
    </article>
  );

  return (
    <main className="section-padding pt-28 pb-16">
      <div className="mb-10 max-w-2xl space-y-4">
        <h1 className="text-4xl font-bold">Services & Forfaits</h1>
        <p className="text-muted-foreground">
          Découvrez nos prestations et nos packs premium avec prix et durées clairement indiqués.
        </p>
      </div>

      <h2 className="mb-4 text-2xl font-semibold">Services</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {services.map((item) => renderCard(item))}
      </div>

      <h2 className="mb-4 mt-10 text-2xl font-semibold">Forfaits</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {packages.map((item) => renderCard(item))}
      </div>
    </main>
  );
};

export default ServicesPage;
