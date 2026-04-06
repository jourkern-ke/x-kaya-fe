import { create } from 'zustand';

interface bottomSheetLanguageState {
  showModal: boolean;
  setShowModal: (key: boolean) => void;
}

export const bottomSheetLanguageStore = create<bottomSheetLanguageState>((set) => ({
  showModal: false,
  setShowModal: (value: boolean) => set({ showModal: value }),
}));