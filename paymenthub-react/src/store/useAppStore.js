import { create } from "zustand";

export const useAppStore = create((set) => ({
  isCollapsed: false,
  toggleSidebar: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
  cardDetails: null,
  setCardDetails: (details) => set({ cardDetails: details }),
}));
