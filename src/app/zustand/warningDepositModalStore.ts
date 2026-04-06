import { create } from 'zustand';

interface State {
  showModal: boolean;
  setShowModal: (v: boolean) => void;
  isWarningClear: boolean;
  setIsWarningClear: (v: boolean) => void;
  onConfirm: (() => void) | null;
  setOnConfirm: (callback: (() => void) | null) => void;
  onCancel: (() => void) | null;
  setOnCancel: (callback: (() => void) | null) => void;
}

export const useWarningDepositModalStore = create<State>((set) => ({
  showModal: false,
  setShowModal: (v: boolean) => set({ showModal: v }),
  isWarningClear: false,
  setIsWarningClear: (v: boolean) => set({ isWarningClear: v }),
  onConfirm: null,
  setOnConfirm: (callback) => set({ onConfirm: callback }),
  onCancel: null,
  setOnCancel: (callback) => set({ onCancel: callback }),
}));