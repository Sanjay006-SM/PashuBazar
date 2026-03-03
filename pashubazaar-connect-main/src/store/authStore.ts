import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
  role: "buyer" | "seller" | "admin" | null;
  section: "livestock" | "pets";
  language: string;
  user: { name: string; initials: string; location: string } | null;
  login: (role: "buyer" | "seller" | "admin", user: { name: string; initials: string; location: string }, section: "livestock" | "pets") => void;
  logout: () => void;
  setLanguage: (lang: string) => void;
  setRole: (role: "buyer" | "seller" | "admin") => void;
  setSection: (section: "livestock" | "pets") => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  role: null,
  section: "livestock",
  language: "English",
  user: null,
  login: (role, user, section) => set({ isLoggedIn: true, role, user, section }),
  logout: () => set({ isLoggedIn: false, role: null, user: null, section: "livestock" }),
  setLanguage: (language) => set({ language }),
  setRole: (role) => set({ role }),
  setSection: (section) => set({ section }),
}));
