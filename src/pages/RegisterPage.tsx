import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const RegisterPage = () => {
  const { user, register, loading } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.role === "client") {
      navigate("/client", { replace: true });
    }
    if (user?.role === "admin") {
      navigate("/admin", { replace: true });
    }
  }, [navigate, user]);

  const validate = () => {
    if (fullName.trim().length < 2) {
      return "Veuillez saisir votre nom complet.";
    }
    if (!email.includes("@")) {
      return "Veuillez saisir un email valide.";
    }
    if (password.length < 6) {
      return "Le mot de passe doit contenir au moins 6 caractères.";
    }
    if (password !== confirmPassword) {
      return "Les mots de passe ne correspondent pas.";
    }
    return "";
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await register({ fullName, email, password, confirmPassword });
      navigate("/client", { replace: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Impossible de créer le compte pour le moment.";
      setError(message);
    }
  };

  return (
    <main className="section-padding pt-28 pb-16 flex justify-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 md:p-8">
        <h1 className="mb-2 text-3xl font-bold">Inscription</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Créez votre compte pour gérer vos réservations.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Nom complet</span>
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
              placeholder="Votre nom"
            />
          </label>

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

          <label className="block space-y-2">
            <span className="text-sm font-medium">Confirmer le mot de passe</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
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
            {loading ? "Création..." : "Créer mon compte"}
          </button>
        </form>

        <p className="mt-5 text-sm text-muted-foreground">
          Déjà inscrit ?{" "}
          <Link to="/auth/login" className="text-primary hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;
