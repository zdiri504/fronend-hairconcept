import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { forgotPasswordAdminRequest } from "@/services/authService";

const ForgotPasswordAdmin = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!email.includes("@")) {
      setError("Veuillez saisir un email administrateur valide.");
      return;
    }

    setLoading(true);
    try {
      const result = await forgotPasswordAdminRequest(email);
      setMessage(result.message);
    } catch {
      setError("Impossible d'envoyer le lien admin pour le moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section-padding pt-28 pb-16 flex justify-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 md:p-8">
        <h1 className="mb-2 text-3xl font-bold">Mot de passe oublié (Admin)</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Entrez votre email admin pour recevoir un lien sécurisé.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Email Admin</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@hairconcept.fr"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
            />
          </label>

          {error && <p className="text-sm text-destructive">{error}</p>}
          {message && <p className="text-sm text-primary">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-primary px-4 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Envoi..." : "Envoyer le lien"}
          </button>
        </form>

        <p className="mt-5 text-sm text-muted-foreground">
          Retour à la <Link to="/auth/admin-login" className="text-primary hover:underline">connexion admin</Link>
        </p>
      </div>
    </main>
  );
};

export default ForgotPasswordAdmin;
