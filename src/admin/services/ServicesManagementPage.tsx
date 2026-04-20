import { FormEvent, useEffect, useMemo, useState } from "react";
import AdminPageHeader from "@/admin/components/AdminPageHeader";
import DataTable from "@/admin/components/DataTable";
import Modal from "@/admin/components/Modal";
import {
  deleteAdminService,
  getAdminServices,
  saveAdminService,
} from "@/admin/services/adminApi";
import { AdminService } from "@/admin/services/types";

const initialForm = {
  name: "",
  duration: 30,
  price: 20,
  active: true,
};

const ServicesManagementPage = () => {
  const [services, setServices] = useState<AdminService[]>([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    const load = async () => {
      const data = await getAdminServices();
      setServices(data);
    };
    void load();
  }, []);

  const filtered = useMemo(
    () => services.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())),
    [search, services],
  );

  const startCreate = () => {
    setEditingId(undefined);
    setForm(initialForm);
    setOpen(true);
  };

  const startEdit = (item: AdminService) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      duration: item.duration,
      price: item.price,
      active: item.active,
    });
    setOpen(true);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = await saveAdminService(form, editingId);
    setServices(data);
    setOpen(false);
  };

  const onDelete = async (id: string) => {
    const data = await deleteAdminService(id);
    setServices(data);
  };

  const columns = [
    {
      key: "name",
      title: "Service",
      render: (row: AdminService) => row.name,
    },
    {
      key: "duration",
      title: "Durée",
      render: (row: AdminService) => `${row.duration} min`,
    },
    {
      key: "price",
      title: "Prix",
      render: (row: AdminService) => `€${row.price}`,
    },
    {
      key: "status",
      title: "État",
      render: (row: AdminService) => (
        <span className="rounded bg-secondary px-2 py-1 text-xs text-muted-foreground">
          {row.active ? "Actif" : "Inactif"}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: (row: AdminService) => (
        <div className="flex gap-2">
          <button
            onClick={() => startEdit(row)}
            className="rounded border border-border px-2 py-1 text-xs hover:border-primary hover:text-primary"
          >
            Modifier
          </button>
          <button
            onClick={() => onDelete(row.id)}
            className="rounded border border-border px-2 py-1 text-xs hover:border-destructive hover:text-destructive"
          >
            Supprimer
          </button>
        </div>
      ),
    },
  ];

  return (
    <main className="space-y-6">
      <AdminPageHeader
        title="Gestion des services"
        subtitle="CRUD des prestations du salon."
        action={
          <button
            onClick={startCreate}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Nouveau service
          </button>
        }
      />

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Rechercher un service..."
        className="w-full max-w-sm rounded-md border border-border bg-card px-3 py-2 text-sm"
      />

      <DataTable columns={columns} data={filtered} />

      <Modal
        open={open}
        title={editingId ? "Modifier le service" : "Créer un service"}
        onClose={() => setOpen(false)}
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <label className="block space-y-1">
            <span className="text-sm">Nom</span>
            <input
              required
              value={form.name}
              onChange={(event) => setForm((previous) => ({ ...previous, name: event.target.value }))}
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm">Durée (min)</span>
            <input
              type="number"
              min={10}
              value={form.duration}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, duration: Number(event.target.value) }))
              }
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm">Prix (€)</span>
            <input
              type="number"
              min={1}
              value={form.price}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, price: Number(event.target.value) }))
              }
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, active: event.target.checked }))
              }
            />
            Service actif
          </label>
          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Enregistrer
          </button>
        </form>
      </Modal>
    </main>
  );
};

export default ServicesManagementPage;
