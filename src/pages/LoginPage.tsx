import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Chrome } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const LoginPage = () => {
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (user?.role === "client") {
      navigate("/client", { replace: true });
    }
    if (user?.role === "admin") {
      navigate("/admin", { replace: true });
    }
  }, [navigate, user]);

  const validate = () => {
    if (!email.includes("@")) {
      return "Veuillez saisir un email valide.";
    }
    if (password.length < 6) {
      return "Le mot de passe doit contenir au moins 6 caractères.";
    }
    return "";
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setInfo("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const authenticatedUser = await login({ email, password });
      const from = (location.state as { from?: string } | undefined)?.from;
      const target = from ?? (authenticatedUser.role === "admin" ? "/admin" : "/client");
      navigate(target, { replace: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Échec de connexion. Vérifiez vos identifiants.";
      setError(message);
    }
  };

  return (
    <main className="section-padding pt-28 pb-16 flex justify-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 md:p-8">
        <h1 className="mb-2 text-3xl font-bold">Connexion</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Connectez-vous avec votre compte client ou admin.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
              placeholder="vous@email.com"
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
          {info && <p className="text-sm text-primary">{info}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setInfo("Connexion Google disponible dès activation backend OAuth.")}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium transition hover:border-primary/40"
        >
          <Chrome className="h-4 w-4" />
          Continuer avec Google
        </button>

        <p className="mt-3 text-sm text-muted-foreground">
          <Link to="/forgot-password" className="text-primary hover:underline">
            Mot de passe oublié ?
          </Link>
        </p>

        <p className="mt-5 text-sm text-muted-foreground">
          Pas de compte ?{" "}
          <Link to="/auth/register" className="text-primary hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
