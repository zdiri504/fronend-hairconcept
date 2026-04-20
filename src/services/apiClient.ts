export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";

type RequestOptions = RequestInit & {
  fallbackData?: unknown;
};

type ApiEnvelope<T> = {
  success: boolean;
  data?: T;
  message?: string;
};

const readAuthToken = () => {
  try {
    const raw = localStorage.getItem("hairconcept-auth");
    if (!raw) {
      return undefined;
    }
    const parsed = JSON.parse(raw) as { token?: string };
    return parsed.token;
  } catch {
    return undefined;
  }
};

export const apiRequest = async <T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> => {
  const { fallbackData, ...requestOptions } = options;

  try {
    const token = readAuthToken();
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(requestOptions.headers ?? {}),
      },
      ...requestOptions,
    });

    if (!response.ok) {
      let errorMessage = `API error: ${response.status}`;
      try {
        const errorPayload = (await response.json()) as { message?: string };
        if (errorPayload?.message) {
          errorMessage = errorPayload.message;
        }
      } catch {
      }
      throw new Error(errorMessage);
    }

    const payload = (await response.json()) as T | ApiEnvelope<T>;

    if (typeof payload === "object" && payload !== null && "success" in payload) {
      const envelope = payload as ApiEnvelope<T>;
      if (envelope.data !== undefined) {
        return envelope.data;
      }
    }

    return payload as T;
  } catch (error) {
    if (fallbackData !== undefined) {
      return fallbackData as T;
    }

    if (error instanceof TypeError && /failed to fetch/i.test(error.message)) {
      throw new Error("Impossible de joindre l'API (http://localhost:5000). Vérifiez que le backend est démarré.");
    }

    throw error;
  }
};
