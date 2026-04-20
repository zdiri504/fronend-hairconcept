import { useEffect, useMemo, useState } from "react";
import AdminPageHeader from "@/admin/components/AdminPageHeader";
import DataTable from "@/admin/components/DataTable";
import {
  getClientAppointments,
  getClients,
} from "@/admin/services/adminApi";
import { AdminAppointment, Client } from "@/admin/services/types";

const UsersManagementPage = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clientAppointments, setClientAppointments] = useState<AdminAppointment[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await getClients();
      setClients(data);
      setSelectedClient(data[0] ?? null);
    };
    void load();
  }, []);

  useEffect(() => {
    const loadAppointments = async () => {
      if (!selectedClient) {
        setClientAppointments([]);
        return;
      }
      const data = await getClientAppointments(selectedClient.id);
      setClientAppointments(data);
    };
    void loadAppointments();
  }, [selectedClient]);

  const clientColumns = [
    { key: "name", title: "Client", render: (row: Client) => row.fullName },
    { key: "email", title: "Email", render: (row: Client) => row.email },
    { key: "phone", title: "Téléphone", render: (row: Client) => row.phone },
    { key: "joined", title: "Inscrit le", render: (row: Client) => row.joinedAt },
    {
      key: "actions",
      title: "Action",
      render: (row: Client) => (
        <button
          onClick={() => setSelectedClient(row)}
          className="rounded border border-border px-2 py-1 text-xs hover:border-primary hover:text-primary"
        >
          Voir profil
        </button>
      ),
    },
  ];

  const totalSpent = useMemo(
    () => clientAppointments.reduce((acc, item) => acc + item.total, 0),
    [clientAppointments],
  );

  return (
    <main className="space-y-6">
      <AdminPageHeader
        title="Gestion des utilisateurs"
        subtitle="Liste clients, profils détaillés et historique de rendez-vous."
      />

      <DataTable columns={clientColumns} data={clients} />

      {selectedClient && (
        <section className="grid gap-6 xl:grid-cols-2">
          <article className="rounded-xl border border-border bg-card p-5">
            <h2 className="mb-3 text-xl font-semibold">Profil client</h2>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Nom :</span> {selectedClient.fullName}
              </p>
              <p>
                <span className="text-muted-foreground">Email :</span> {selectedClient.email}
              </p>
              <p>
                <span className="text-muted-foreground">Téléphone :</span> {selectedClient.phone}
              </p>
              <p>
                <span className="text-muted-foreground">Visites :</span> {selectedClient.totalVisits}
              </p>
              <p>
                <span className="text-muted-foreground">Total historique :</span> €{totalSpent}
              </p>
            </div>
          </article>

          <article className="rounded-xl border border-border bg-card p-5">
            <h2 className="mb-3 text-xl font-semibold">Historique rendez-vous</h2>
            <div className="space-y-2">
              {clientAppointments.length === 0 && (
                <p className="text-sm text-muted-foreground">Aucun rendez-vous trouvé.</p>
              )}
              {clientAppointments.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-border bg-background/40 p-3 text-sm"
                >
                  <p className="font-medium">{item.serviceName}</p>
                  <p className="text-muted-foreground">
                    {item.date} • {item.slot} • {item.status}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>
      )}
    </main>
  );
};

export default UsersManagementPage;
