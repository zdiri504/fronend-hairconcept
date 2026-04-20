import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPasswordRequest } from "@/services/passwordResetAxios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState("client");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!email.includes("@")) {
      setError("Veuillez saisir un email valide.");
      return;
    }

    setLoading(true);
    try {
      const result = await forgotPasswordRequest({ email, accountType });
      setMessage(result.message);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section-padding pt-28 pb-16 flex justify-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 md:p-8">
        <h1 className="mb-2 text-3xl font-bold">Mot de passe oublié</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Entrez votre email pour recevoir un lien de réinitialisation.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Type de compte</span>
            <select
              value={accountType}
              onChange={(event) => setAccountType(event.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
            >
              <option value="client">Client</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="vous@email.com"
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
          Retour à la <Link to="/auth/login" className="text-primary hover:underline">connexion</Link>
        </p>
      </div>
    </main>
  );
};

export default ForgotPassword;
