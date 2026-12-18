import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { BeltChoice, BeltMode, Session } from "../types";

const KEY = "studio-bjj-session-v1";

const defaultSession: Session = {
  name: "",
  belt: "todas",
  mode: "ate",
  favorites: [],
  studied: [],
  recent: [],
  onboarded: false,
};

function load(): Session {
  if (typeof localStorage === "undefined") return defaultSession;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSession;
    return { ...defaultSession, ...(JSON.parse(raw) as Partial<Session>) };
  } catch {
    return defaultSession;
  }
}

interface SessionApi {
  session: Session;
  setName: (name: string) => void;
  setBelt: (belt: BeltChoice) => void;
  setMode: (mode: BeltMode) => void;
  toggleFavorite: (id: string) => void;
  toggleStudied: (id: string) => void;
  markRecent: (id: string) => void;
  finishOnboarding: (belt: BeltChoice, name: string) => void;
  reset: () => void;
}

const SessionContext = createContext<SessionApi | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(session));
  }, [session]);

  const api = useMemo<SessionApi>(
    () => ({
      session,
      setName: (name) => setSession((current) => ({ ...current, name })),
      setBelt: (belt) => setSession((current) => ({ ...current, belt, onboarded: true })),
      setMode: (mode) => setSession((current) => ({ ...current, mode })),
      toggleFavorite: (id) =>
        setSession((current) => ({
          ...current,
          favorites: current.favorites.includes(id)
            ? current.favorites.filter((item) => item !== id)
            : [...current.favorites, id],
        })),
      toggleStudied: (id) =>
        setSession((current) => ({
          ...current,
          studied: current.studied.includes(id)
            ? current.studied.filter((item) => item !== id)
            : [...current.studied, id],
        })),
      markRecent: (id) =>
        setSession((current) => {
          if (current.recent[0] === id) return current;
          return {
            ...current,
            recent: [id, ...current.recent.filter((item) => item !== id)].slice(0, 12),
          };
        }),
      finishOnboarding: (belt, name) =>
        setSession((current) => ({
          ...current,
          belt,
          name: name.trim(),
          onboarded: true,
          mode: "ate",
        })),
      reset: () => setSession(defaultSession),
    }),
    [session],
  );

  return <SessionContext.Provider value={api}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error("Sessão usada fora do provider");
  return value;
}
