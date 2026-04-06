import { create } from 'zustand';

interface BottomSheetSupportState {
  showModal: boolean;
  setShowModal: (key: boolean) => void;
}

export const bottomSheetSupportStore = create<BottomSheetSupportState>((set) => ({
  showModal: false,
  setShowModal: (value) => set({ showModal: value }),
}));