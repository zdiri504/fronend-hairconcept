import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

const parseApiError = (error, fallbackMessage) => {
  if (axios.isAxiosError(error)) {
    const apiMessage = error.response?.data?.message;
    if (apiMessage) {
      return apiMessage;
    }
    if (error.code === "ECONNABORTED") {
      return "Le serveur met trop de temps à répondre.";
    }
  }

  return fallbackMessage;
};

export const forgotPasswordRequest = async ({ email, accountType = "client" }) => {
  try {
    const response = await client.post("/auth/forgot-password", {
      email,
      accountType,
    });

    return response.data?.data ?? { message: "Lien envoyé si le compte existe." };
  } catch (error) {
    throw new Error(parseApiError(error, "Impossible d'envoyer le lien de réinitialisation."));
  }
};

export const resetPasswordRequest = async ({ token, password, accountType = "client" }) => {
  try {
    const response = await client.post("/auth/reset-password", {
      token,
      password,
      accountType,
    });

    return response.data?.data ?? { message: "Mot de passe réinitialisé." };
  } catch (error) {
    throw new Error(parseApiError(error, "Impossible de réinitialiser le mot de passe."));
  }
};
