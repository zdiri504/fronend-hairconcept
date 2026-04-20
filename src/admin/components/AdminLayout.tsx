import { NavLink, Outlet } from "react-router-dom";
import { BarChart3, CalendarDays, Package, Scissors, Users } from "lucide-react";

const links = [
  { to: "/admin", label: "Dashboard", icon: BarChart3, end: true },
  { to: "/admin/planning", label: "Planning", icon: CalendarDays },
  { to: "/admin/services", label: "Services", icon: Scissors },
  { to: "/admin/products", label: "Produits & Promos", icon: Package },
  { to: "/admin/users", label: "Utilisateurs", icon: Users },
];

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-10">
      <div className="section-padding py-0 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-xl border border-border bg-card p-4 h-fit sticky top-24">
          <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
            Back Office
          </p>
          <nav className="space-y-2">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${
                      isActive
                        ? "bg-primary/15 text-primary border border-primary/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </aside>

        <section>
          <Outlet />
        </section>
      </div>
    </div>
  );
};

export default AdminLayout;
