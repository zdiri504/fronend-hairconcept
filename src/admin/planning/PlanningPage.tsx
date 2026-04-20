import { FormEvent, useEffect, useMemo, useState } from "react";
import AdminPageHeader from "@/admin/components/AdminPageHeader";
import DataTable from "@/admin/components/DataTable";
import Modal from "@/admin/components/Modal";
import {
  createBlockedSlot,
  getAdminAppointments,
  getBlockedSlots,
  updateAppointmentStatus,
} from "@/admin/services/adminApi";
import { AdminAppointment, BlockedSlot } from "@/admin/services/types";

type CalendarView = "day" | "week" | "month";

const PlanningPage = () => {
  const [view, setView] = useState<CalendarView>("week");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([]);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [blockForm, setBlockForm] = useState({ date: selectedDate, slot: "09:00", reason: "" });

  useEffect(() => {
    const load = async () => {
      const [appointmentsData, blockedData] = await Promise.all([
        getAdminAppointments(),
        getBlockedSlots(),
      ]);
      setAppointments(appointmentsData);
      setBlockedSlots(blockedData);
    };
    void load();
  }, []);

  const filteredAppointments = useMemo(() => {
    if (view === "day") {
      return appointments.filter((item) => item.date === selectedDate);
    }

    if (view === "week") {
      const date = new Date(`${selectedDate}T00:00:00`);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay() + 1);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      const weekStartIso = weekStart.toISOString().slice(0, 10);
      const weekEndIso = weekEnd.toISOString().slice(0, 10);
      return appointments.filter((item) => item.date >= weekStartIso && item.date <= weekEndIso);
    }

    const month = selectedDate.slice(0, 7);
    return appointments.filter((item) => item.date.startsWith(month));
  }, [appointments, selectedDate, view]);

  const handleStatusChange = async (
    appointmentId: string,
    status: AdminAppointment["status"],
  ) => {
    const updated = await updateAppointmentStatus(appointmentId, status);
    setAppointments(updated);
  };

  const handleBlockSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const updated = await createBlockedSlot(blockForm);
    setBlockedSlots(updated);
    setIsBlockModalOpen(false);
    setBlockForm({ date: selectedDate, slot: "09:00", reason: "" });
  };

  const columns = [
    {
      key: "datetime",
      title: "Date / Heure",
      render: (row: AdminAppointment) => (
        <div>
          <p className="font-medium">{row.date}</p>
          <p className="text-xs text-muted-foreground">{row.slot}</p>
        </div>
      ),
    },
    {
      key: "client",
      title: "Client",
      render: (row: AdminAppointment) => (
        <div>
          <p>{row.clientName}</p>
          <p className="text-xs text-muted-foreground">{row.serviceName}</p>
        </div>
      ),
    },
    {
      key: "barber",
      title: "Coiffeur",
      render: (row: AdminAppointment) => row.barberName,
    },
    {
      key: "status",
      title: "Statut",
      render: (row: AdminAppointment) => (
        <span className="rounded-md bg-secondary px-2 py-1 text-xs uppercase tracking-wide text-muted-foreground">
          {row.status}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: (row: AdminAppointment) => (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleStatusChange(row.id, "confirmed")}
            className="rounded border border-border px-2 py-1 text-xs transition hover:border-primary hover:text-primary"
          >
            Valider
          </button>
          <button
            onClick={() => handleStatusChange(row.id, "refused")}
            className="rounded border border-border px-2 py-1 text-xs transition hover:border-destructive hover:text-destructive"
          >
            Refuser
          </button>
        </div>
      ),
    },
  ];

  return (
    <main className="space-y-6">
      <AdminPageHeader
        title="Planning"
        subtitle="Gestion du calendrier, validation des réservations et blocage de créneaux."
        action={
          <button
            onClick={() => setIsBlockModalOpen(true)}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Bloquer un créneau
          </button>
        }
      />

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["day", "week", "month"] as CalendarView[]).map((item) => (
              <button
                key={item}
                onClick={() => setView(item)}
                className={`rounded-md border px-3 py-1.5 text-sm capitalize transition ${
                  view === item
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
      </section>

      <section>
        <DataTable columns={columns} data={filteredAppointments} emptyLabel="Aucun rendez-vous sur cette période" />
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-3 text-lg font-semibold">Créneaux bloqués</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {blockedSlots.length === 0 && (
            <p className="text-sm text-muted-foreground">Aucun créneau bloqué.</p>
          )}
          {blockedSlots.map((slot) => (
            <article key={slot.id} className="rounded-lg border border-border bg-background/40 p-3 text-sm">
              <p className="font-medium">
                {slot.date} • {slot.slot}
              </p>
              <p className="text-muted-foreground">{slot.reason}</p>
            </article>
          ))}
        </div>
      </section>

      <Modal
        open={isBlockModalOpen}
        title="Bloquer un créneau"
        onClose={() => setIsBlockModalOpen(false)}
      >
        <form onSubmit={handleBlockSubmit} className="space-y-3">
          <label className="block space-y-1">
            <span className="text-sm">Date</span>
            <input
              type="date"
              value={blockForm.date}
              onChange={(event) =>
                setBlockForm((previous) => ({ ...previous, date: event.target.value }))
              }
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm">Heure</span>
            <input
              type="time"
              value={blockForm.slot}
              onChange={(event) =>
                setBlockForm((previous) => ({ ...previous, slot: event.target.value }))
              }
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm">Motif</span>
            <textarea
              required
              rows={3}
              value={blockForm.reason}
              onChange={(event) =>
                setBlockForm((previous) => ({ ...previous, reason: event.target.value }))
              }
              className="w-full rounded border border-border bg-background px-3 py-2 text-sm"
            />
          </label>
          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Confirmer
          </button>
        </form>
      </Modal>
    </main>
  );
};

export default PlanningPage;
