import { create } from "zustand";

type TSearchStore = {
  query: string;
  setQuery: (query: string) => void;
};

export const useSearchStore = create<TSearchStore>()((set) => ({
  query: "",
  setQuery: (query) => set(() => ({ query: query })),
}));
