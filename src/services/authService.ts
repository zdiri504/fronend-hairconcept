import { apiRequest } from "@/services/apiClient";

export type UserRole = "client" | "admin";

type AuthPayload = {
  email: string;
  password: string;
  fullName?: string;
  confirmPassword?: string;
};

type AuthBackendResponse = {
  user: {
    id: number | string;
    name: string;
    email: string;
    role?: UserRole;
  };
  token: string;
};

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  token: string;
  role: UserRole;
};

const normalizeAuthUser = (
  payload: AuthUser | AuthBackendResponse,
  fallbackRole: UserRole,
): AuthUser => {
  if (typeof payload === "object" && payload !== null && "user" in payload && "token" in payload) {
    const backend = payload as AuthBackendResponse;
    return {
      id: String(backend.user.id),
      fullName: backend.user.name,
      email: backend.user.email,
      token: backend.token,
      role: backend.user.role ?? fallbackRole,
    };
  }

  const existing = payload as AuthUser;
  return {
    ...existing,
    id: String(existing.id),
    role: existing.role ?? fallbackRole,
  };
};

export const loginRequest = async (payload: AuthPayload): Promise<AuthUser> => {
  const response = await apiRequest<AuthUser | AuthBackendResponse>("/client/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return normalizeAuthUser(response, "client");
};

export const registerRequest = async (payload: AuthPayload): Promise<AuthUser> => {
  const response = await apiRequest<AuthUser | AuthBackendResponse>("/client/register", {
    method: "POST",
    body: JSON.stringify({
      fullName: payload.fullName,
      email: payload.email,
      password: payload.password,
      confirmPassword: payload.confirmPassword,
    }),
  });

  return normalizeAuthUser(response, "client");
};

export const adminLoginRequest = async (payload: AuthPayload): Promise<AuthUser> => {
  const response = await apiRequest<AuthUser | AuthBackendResponse>("/admin/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return normalizeAuthUser(response, "admin");
};

export const forgotPasswordClientRequest = async (email: string): Promise<{ message: string }> => {
  const response = await apiRequest<{ message: string }>(
    "/client/forgot-password",
    {
      method: "POST",
      body: JSON.stringify({ email }),
      fallbackData: {
        message: "Si cette adresse email existe, un lien de réinitialisation a été envoyé.",
      },
    },
  );

  return response;
};

export const resetPasswordClientRequest = async (
  token: string,
  password: string,
): Promise<{ message: string }> => {
  const response = await apiRequest<{ message: string } | ApiEnvelope<{ message: string }>>(
    `/client/reset-password/${encodeURIComponent(token)}`,
    {
      method: "POST",
      body: JSON.stringify({ password }),
      fallbackData: { message: "Mot de passe réinitialisé avec succès." },
    },
  );

  return response as { message: string };
};

export const forgotPasswordAdminRequest = async (email: string): Promise<{ message: string }> => {
  const response = await apiRequest<{ message: string }>(
    "/admin/forgot-password",
    {
      method: "POST",
      body: JSON.stringify({ email }),
      fallbackData: {
        message: "Si cette adresse email existe, un lien de réinitialisation a été envoyé.",
      },
    },
  );

  return response;
};

export const resetPasswordAdminRequest = async (
  token: string,
  password: string,
): Promise<{ message: string }> => {
  const response = await apiRequest<{ message: string }>(
    `/admin/reset-password/${encodeURIComponent(token)}`,
    {
      method: "POST",
      body: JSON.stringify({ password }),
      fallbackData: { message: "Mot de passe réinitialisé avec succès." },
    },
  );

  return response;
};
