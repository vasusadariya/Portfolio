import { create } from 'zustand';

interface QuickViewStore {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

export const useQuickViewStore = create<QuickViewStore>((set) => ({
  isOpen: false,
  setOpen: (isOpen) => set(() => ({ isOpen })),
}));
