import axios from "axios";

const API_ROOT = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_ROOT,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

const parseError = (error, fallback) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || fallback;
  }
  return fallback;
};

export const forgotPasswordAdmin = async (email) => {
  try {
    const response = await api.post("/admin/forgot-password", { email });
    return response.data?.data ?? { message: "Lien envoyé." };
  } catch (error) {
    throw new Error(parseError(error, "Impossible d'envoyer le lien admin."));
  }
};

export const resetPasswordAdmin = async ({ token, password }) => {
  try {
    const response = await api.post(`/admin/reset-password/${encodeURIComponent(token)}`, {
      password,
    });
    return response.data?.data ?? { message: "Mot de passe réinitialisé." };
  } catch (error) {
    throw new Error(parseError(error, "Impossible de réinitialiser le mot de passe admin."));
  }
};
