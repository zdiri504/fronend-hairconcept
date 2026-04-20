import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const AdminLoginPage = () => {
  const { user, loginAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.role === "admin") {
      navigate("/admin", { replace: true });
    }
    if (user?.role === "client") {
      navigate("/client", { replace: true });
    }
  }, [navigate, user]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.includes("@")) {
      setError("Veuillez saisir un email administrateur valide.");
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe administrateur est invalide.");
      return;
    }

    try {
      await loginAdmin({ email, password });
      const from = (location.state as { from?: string } | undefined)?.from ?? "/admin";
      navigate(from, { replace: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Connexion administrateur refusée. Vérifiez vos identifiants.";
      setError(message);
    }
  };

  return (
    <main className="section-padding pt-28 pb-16 flex justify-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 md:p-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">
          <ShieldCheck className="h-3.5 w-3.5" />
          Accès Back-Office
        </div>

        <h1 className="mb-2 text-3xl font-bold">Connexion Admin</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Réservé au gérant et au staff autorisé.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
              placeholder="admin@hairconcept.fr"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Mot de passe</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
              placeholder="••••••••"
            />
          </label>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Connexion..." : "Accéder au dashboard"}
          </button>
        </form>

        <p className="mt-3 text-sm text-muted-foreground">
          <Link to="/forgot-password-admin" className="text-primary hover:underline">
            Mot de passe admin oublié ?
          </Link>
        </p>

        <p className="mt-5 text-sm text-muted-foreground">
          Vous êtes client ?{" "}
          <Link to="/auth/login" className="text-primary hover:underline">
            Se connecter en tant que client
          </Link>
        </p>
      </div>
    </main>
  );
};

export default AdminLoginPage;
