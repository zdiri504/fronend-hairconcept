import { FormEvent, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  cancelAppointment,
  getAppointmentHistory,
  getProfile,
  updateProfileRequest,
} from "@/services/clientService";
import {
  getMyRecommendations,
  RecommendationPayload,
} from "@/services/recommendationService";
import RecommendationsPanel from "@/components/RecommendationsPanel";
import { Appointment, UserProfile } from "@/services/mockData";

const canCancelAppointment = (appointment: Appointment) => {
  if (appointment.status !== "upcoming") {
    return false;
  }
  const appointmentDate = new Date(`${appointment.date}T${appointment.slot}:00`);
  const differenceMs = appointmentDate.getTime() - Date.now();
  const hoursRemaining = differenceMs / (1000 * 60 * 60);
  return hoursRemaining >= 12;
};

const ClientSpacePage = () => {
  const { user, updateUserName } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendationPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [history, profileData] = await Promise.all([
          getAppointmentHistory(),
          getProfile(),
        ]);
        setAppointments(history);
        setProfile(profileData);

        const reco = await getMyRecommendations();
        setRecommendations(reco);
      } finally {
        setIsLoading(false);
      }
    };
    void loadData();
  }, []);

  const upcomingCount = useMemo(
    () => appointments.filter((item) => item.status === "upcoming").length,
    [appointments],
  );

  const onCancel = async (appointmentId: string) => {
    setMessage("");
    await cancelAppointment(appointmentId);
    setAppointments((previous) =>
      previous.map((item) =>
        item.id === appointmentId ? { ...item, status: "cancelled" } : item,
      ),
    );
    setMessage("Le rendez-vous a été annulé.");
  };

  const onProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile) {
      return;
    }
    const saved = await updateProfileRequest(profile);
    updateUserName(saved.fullName);
    setMessage("Profil mis à jour avec succès.");
  };

  if (isLoading) {
    return <main className="section-padding pt-28">Chargement de votre espace client...</main>;
  }

  return (
    <main className="section-padding pt-28 pb-16 space-y-8">
      <section className="rounded-2xl border border-border bg-card p-6">
        <h1 className="text-3xl font-bold">Espace Client</h1>
        <p className="mt-2 text-muted-foreground">
          Bonjour {user?.fullName ?? "Client"}, vous avez {upcomingCount} rendez-vous à venir.
        </p>
      </section>

      {message && <p className="text-sm text-primary">{message}</p>}

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 text-2xl font-semibold">Historique des rendez-vous</h2>
          <div className="space-y-3">
            {appointments.map((appointment) => (
              <article
                key={appointment.id}
                className="rounded-lg border border-border bg-background/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{appointment.serviceName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {appointment.date} à {appointment.slot}
                      {appointment.barberName ? ` • ${appointment.barberName}` : ""}
                    </p>
                  </div>
                  <span className="rounded-md bg-secondary px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground">
                    {appointment.status}
                  </span>
                </div>

                {canCancelAppointment(appointment) && (
                  <button
                    onClick={() => onCancel(appointment.id)}
                    className="mt-3 rounded-md border border-border px-3 py-1.5 text-sm transition hover:border-destructive hover:text-destructive"
                  >
                    Annuler le rendez-vous
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>

        <form
          onSubmit={onProfileSubmit}
          className="rounded-2xl border border-border bg-card p-6 space-y-4"
        >
          <h2 className="text-2xl font-semibold">Mon profil</h2>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Nom complet</span>
            <input
              value={profile?.fullName ?? ""}
              onChange={(event) =>
                setProfile((previous) =>
                  previous ? { ...previous, fullName: event.target.value } : previous,
                )
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              value={profile?.email ?? ""}
              onChange={(event) =>
                setProfile((previous) =>
                  previous ? { ...previous, email: event.target.value } : previous,
                )
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Téléphone</span>
            <input
              value={profile?.phone ?? ""}
              onChange={(event) =>
                setProfile((previous) =>
                  previous ? { ...previous, phone: event.target.value } : previous,
                )
              }
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
            />
          </label>

          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Mettre à jour
          </button>
        </form>
      </section>

      {recommendations && <RecommendationsPanel recommendations={recommendations} />}
    </main>
  );
};

export default ClientSpacePage;
