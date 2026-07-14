import { createContext, useContext } from "react";

export type Route = { name: "home" | "project"; slug?: string };

export type NavContextValue = {
  route: Route;
  goToProject: (slug: string) => void;
  goHome: (targetId?: string) => void;
  scrollToSection: (id: string) => void;
  toggleMenu?: (open: boolean) => void;
};

export const NavContext = createContext<NavContextValue | null>(null);

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used within NavContext.Provider");
  return ctx;
}
