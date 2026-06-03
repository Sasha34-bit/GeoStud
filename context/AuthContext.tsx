import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import { graphqlClient } from "@/helpers/graphqlClient";
import { CreateUserDocument, GetMeDocument, LoginDocument, LogoutDocument, UserRole } from "@/graphql/generated/graphql";

export type UserSession = {
  id: string;
  name: string;
  role: UserRole;
  isAdmin: boolean;
  lastLocationAt?: string | null;
  needsRegion: false;
};

type AuthState = {
  user: UserSession | null;
  loading: boolean;
  login: (credentials: { login: string; password: string }) => Promise<{ error: string | null; user: UserSession | null }>;
  register: (payload: {
    id: string;
    login: string;
    name: string;
    password: string;
  }) => Promise<{ error: string | null; user: UserSession | null }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<UserSession | null>;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

const normalizeIsAdmin = (value: unknown) => value === true || value === "true";
const normalizeRole = (role: unknown, isAdmin: boolean): UserRole => {
  if (role === UserRole.Admin || role === "admin") return UserRole.Admin;
  if (role === UserRole.Manager || role === "manager") return UserRole.Manager;
  if (role === UserRole.Student || role === "user" || role === "student") return UserRole.Student;
  return isAdmin ? UserRole.Admin : UserRole.Student;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  const persistUser = (session: UserSession | null) => {
    if (session) {
      Cookies.set("geostud-auth", JSON.stringify(session), { sameSite: "lax" });
    } else {
      Cookies.remove("geostud-auth");
    }
  };

  const refreshSession = useMemo(
    () => async () => {
      try {
        const { getMe } = await graphqlClient.request(GetMeDocument);
        if (!getMe) {
          persistUser(null);
          setUser(null);
          return null;
        }
        const session: UserSession = {
          id: getMe.id,
          name: getMe.name,
          isAdmin: getMe.isAdmin,
          role: getMe.role,
          lastLocationAt: getMe.lastLocationAt ?? null,
          needsRegion: false,
        };
        persistUser(session);
        setUser(session);
        return session;
      } catch (error) {
        persistUser(null);
        setUser(null);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const stored = Cookies.get("geostud-auth");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Partial<UserSession>;
        if (parsed && parsed.id) {
          const isAdmin = normalizeIsAdmin(parsed.isAdmin);
          const role = normalizeRole(parsed.role, isAdmin);
          setUser({
            id: parsed.id,
            name: parsed.name ?? "",
            role,
            isAdmin: role === UserRole.Admin,
            lastLocationAt: parsed.lastLocationAt ?? null,
            needsRegion: false,
          });
        }
      } catch (e) {
        console.warn("Auth cookie parse error", e);
      }
    }
    // Always verify cookie against server (httpOnly tokens) on load
    refreshSession();
  }, [refreshSession]);

  const handleAuthError = (payload: { __typename?: string } | null | undefined) => {
    if (!payload) return null;
    if (payload.__typename === "ErrorNotFound") return "Пользователь не найден или пароль неверный";
    if (payload.__typename === "ErrorUnauthorized") return "Нет прав для входа";
    return "Неизвестная ошибка авторизации";
  };

  const login = async (credentials: { login: string; password: string }) => {
    const { login: loginResult } = await graphqlClient.request(LoginDocument, credentials);
    const errorMessage = handleAuthError(loginResult);
    if (errorMessage) {
      persistUser(null);
      setUser(null);
      return { error: errorMessage, user: null };
    }
    const session = await refreshSession();
    return { error: null, user: session };
  };

  const register = async (payload: { id: string; login: string; name: string; password: string }) => {
    const { createUser } = await graphqlClient.request(CreateUserDocument, {
      user: payload,
    });

    if (createUser?.__typename === "ErrorNotFound") {
      return { error: "Не удалось создать пользователя", user: null };
    }

    return login({ login: payload.login, password: payload.password });
  };

  const logout = async () => {
    try {
      await graphqlClient.request(LogoutDocument);
    } catch (e) {
      // ignore network errors to allow local cleanup
    }
    persistUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
