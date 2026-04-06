import { create } from 'zustand';

interface BottomSheetTransactionState {
  showModal: boolean;
  setShowModal: (key: boolean) => void;
  selectionTab: string;
  setSelectionTab: (key: string) => void;
}

export const bottomSheetTransactionStore = create<BottomSheetTransactionState>((set) => ({
  showModal: false,
  setShowModal: (value) => set({ showModal: value }),
  selectionTab: "deposit",
  setSelectionTab: (value) => set({ selectionTab: value }),
}));