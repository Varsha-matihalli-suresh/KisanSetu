/**
 * hooks/useStore.ts — Zustand global state: auth + language + app flow
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { updateLanguage } from "../api/endpoints";

interface AuthUser {
  user_id: number;
  name: string | null;
  language: string;
}

interface AppStore {
  // Auth
  token: string | null;
  user: AuthUser | null;
  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;

  // App flow
  flow: "login" | "langSelect" | "app";
  setFlow: (flow: "login" | "langSelect" | "app") => void;

  // Language
  lang: string;
  setLang: (lang: string) => void;

  // Active page
  activePage: string;
  setActivePage: (page: string) => void;
}

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      flow: "login",
      lang: "English",
      activePage: "Home",

      setAuth: (token, user) => {
        localStorage.setItem("ks_token", token);
        set({ token, user, lang: user.language });
      },

      logout: () => {
        localStorage.removeItem("ks_token");
        set({ token: null, user: null, flow: "login", activePage: "Home" });
      },

      setFlow: (flow) => set({ flow }),

      setLang: async (lang) => {
        set({ lang });
        // Persist to backend if logged in
        if (get().token) {
          try {
            await updateLanguage(lang);
          } catch {
            // silent fail — lang still updated locally
          }
        }
      },

      setActivePage: (page) => set({ activePage: page }),
    }),
    {
      name: "kisansetu-store",
      partializer: (state) => ({
        token: state.token,
        user: state.user,
        lang: state.lang,
        flow: state.token ? "app" : "login",
      }),
    }
  )
);
