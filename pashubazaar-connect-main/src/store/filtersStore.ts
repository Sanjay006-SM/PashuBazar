import { create } from 'zustand';

interface FiltersState {
  searchQuery: string;
  animalTypes: string[];
  priceMin: number;
  priceMax: number;
  milkYield: string | null;
  breeds: string[];
  districts: string[];
  ageRange: string | null;
  mlVerifiedOnly: boolean;
  pregnantOnly: boolean;
  vaccinatedOnly: boolean;
  sortBy: "recommended" | "newest" | "price_asc" | "price_desc" | "milk_yield";
  viewMode: "grid" | "list";
  activeTab: "livestock" | "pets" | "all";
  activeSubTab: string;
  setFilter: (key: string, value: unknown) => void;
  clearAll: () => void;
}

export const useFiltersStore = create<FiltersState>((set) => ({
  searchQuery: "",
  animalTypes: [],
  priceMin: 0,
  priceMax: 500000,
  milkYield: null,
  breeds: [],
  districts: [],
  ageRange: null,
  mlVerifiedOnly: false,
  pregnantOnly: false,
  vaccinatedOnly: false,
  sortBy: "recommended",
  viewMode: "grid",
  activeTab: "livestock",
  activeSubTab: "all",
  setFilter: (key, value) => set((state) => ({ ...state, [key]: value })),
  clearAll: () => set({
    searchQuery: "", animalTypes: [], priceMin: 0, priceMax: 500000,
    milkYield: null, breeds: [], districts: [], ageRange: null,
    mlVerifiedOnly: false, pregnantOnly: false, vaccinatedOnly: false,
    sortBy: "recommended", activeSubTab: "all",
  }),
}));
