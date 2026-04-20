import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  adminLoginRequest,
  AuthUser,
  loginRequest,
  registerRequest,
  UserRole,
} from "@/services/authService";

type AuthInput = {
  email: string;
  password: string;
  fullName?: string;
  confirmPassword?: string;
};

type AuthContextType = {
  user: AuthUser | null;
  role: UserRole | null;
  loading: boolean;
  login: (payload: AuthInput) => Promise<AuthUser>;
  loginClient: (payload: AuthInput) => Promise<void>;
  loginAdmin: (payload: AuthInput) => Promise<void>;
  register: (payload: AuthInput) => Promise<void>;
  logout: () => void;
  updateUserName: (fullName: string) => void;
};

const STORAGE_KEY = "hairconcept-auth";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);
  const role = user?.role ?? null;

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return;
    }
    try {
      setUser(JSON.parse(raw) as AuthUser);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }, [user]);

  const login = async (payload: AuthInput): Promise<AuthUser> => {
    setLoading(true);
    try {
      try {
        const clientUser = await loginRequest(payload);
        if (clientUser.role === "client") {
          setUser(clientUser);
          return clientUser;
        }
      } catch {
      }

      try {
        const adminUser = await adminLoginRequest(payload);
        if (adminUser.role === "admin") {
          setUser(adminUser);
          return adminUser;
        }
      } catch {
      }

      throw new Error("Email ou mot de passe invalide.");
    } finally {
      setLoading(false);
    }
  };

  const loginClient = async (payload: AuthInput) => {
    setLoading(true);
    try {
      const data = await loginRequest(payload);
      if (data.role !== "client") {
        throw new Error("Accès client requis");
      }
      setUser(data);
    } finally {
      setLoading(false);
    }
  };

  const loginAdmin = async (payload: AuthInput) => {
    setLoading(true);
    try {
      const data = await adminLoginRequest(payload);
      if (data.role !== "admin") {
        throw new Error("Accès admin requis");
      }
      setUser(data);
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: AuthInput) => {
    setLoading(true);
    try {
      const data = await registerRequest(payload);
      setUser(data);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => setUser(null);

  const updateUserName = (fullName: string) => {
    setUser((previous) => (previous ? { ...previous, fullName } : previous));
  };

  const value = useMemo(
    () => ({
      user,
      role,
      loading,
      login,
      loginClient,
      loginAdmin,
      register,
      logout,
      updateUserName,
    }),
    [loading, role, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
