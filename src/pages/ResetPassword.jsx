import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { resetPasswordRequest } from "@/services/passwordResetAxios";

const ResetPassword = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get("token") ?? "";
  const queryType = params.get("type") ?? "client";

  const [accountType, setAccountType] = useState(queryType === "admin" ? "admin" : "client");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!token) {
      setError("Token manquant dans le lien de réinitialisation.");
      return;
    }

    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    try {
      const result = await resetPasswordRequest({
        token,
        password,
        accountType,
      });
      setMessage(result.message);
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate(accountType === "admin" ? "/auth/admin-login" : "/auth/login", { replace: true });
      }, 1200);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section-padding pt-28 pb-16 flex justify-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 md:p-8">
        <h1 className="mb-2 text-3xl font-bold">Réinitialiser le mot de passe</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Entrez un nouveau mot de passe sécurisé.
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
            <span className="text-sm font-medium">Nouveau mot de passe</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-primary/30 focus:ring"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Confirmer le mot de passe</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="••••••••"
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
            {loading ? "Validation..." : "Valider le nouveau mot de passe"}
          </button>
        </form>

        <p className="mt-5 text-sm text-muted-foreground">
          Retour à la <Link to="/auth/login" className="text-primary hover:underline">connexion</Link>
        </p>
      </div>
    </main>
  );
};

export default ResetPassword;
