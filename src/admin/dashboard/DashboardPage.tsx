import { useEffect, useState } from "react";
import { BarChart3, CalendarCheck2, UserPlus, Wallet } from "lucide-react";
import {
  Bar,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AdminPageHeader from "@/admin/components/AdminPageHeader";
import StatCard from "@/admin/components/StatCard";
import {
  getAdminAppointments,
  getDashboardStats,
  getRevenueSeries,
} from "@/admin/services/adminApi";
import { AdminAppointment, DashboardStats, RevenuePoint } from "@/admin/services/types";

const DashboardPage = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [series, setSeries] = useState<RevenuePoint[]>([]);
  const [latestAppointments, setLatestAppointments] = useState<AdminAppointment[]>([]);

  useEffect(() => {
    const load = async () => {
      const [statsData, seriesData, appointmentsData] = await Promise.all([
        getDashboardStats(),
        getRevenueSeries(),
        getAdminAppointments(),
      ]);
      setStats(statsData);
      setSeries(seriesData);
      setLatestAppointments(appointmentsData.slice(0, 5));
    };
    void load();
  }, []);

  return (
    <main className="space-y-6">
      <AdminPageHeader
        title="Dashboard"
        subtitle="Vue globale des performances et des rendez-vous du salon."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Rendez-vous aujourd'hui"
          value={String(stats?.appointmentsToday ?? 0)}
          icon={<CalendarCheck2 className="h-4 w-4" />}
        />
        <StatCard
          title="Rendez-vous semaine"
          value={String(stats?.appointmentsWeek ?? 0)}
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <StatCard
          title="Chiffre d'affaires"
          value={`€${stats?.revenueMonth ?? 0}`}
          hint="Mois en cours"
          icon={<Wallet className="h-4 w-4" />}
        />
        <StatCard
          title="Nouveaux clients"
          value={String(stats?.newClientsMonth ?? 0)}
          hint="Mois en cours"
          icon={<UserPlus className="h-4 w-4" />}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <article className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 text-lg font-semibold">Évolution du chiffre d'affaires</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                  }}
                />
                <Line
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <h2 className="mb-4 text-lg font-semibold">Volume de réservations</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="label" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                  }}
                />
                <Bar dataKey="bookings" fill="hsl(var(--accent))" radius={[6, 6, 0, 0]} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 text-lg font-semibold">Derniers rendez-vous</h2>
        <div className="space-y-3">
          {latestAppointments.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-background/40 p-3 text-sm"
            >
              <div>
                <p className="font-medium">{item.clientName}</p>
                <p className="text-muted-foreground">
                  {item.serviceName} • {item.date} {item.slot}
                </p>
              </div>
              <span className="rounded-md bg-secondary px-2.5 py-1 text-xs uppercase tracking-wide text-muted-foreground">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default DashboardPage;
