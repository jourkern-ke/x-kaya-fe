import { create } from "zustand";

interface ConfirmPasswordWithdrawModalState {
  show: boolean;
  setShow: (show: boolean) => void;
  showWarning: boolean;
  setShowWarning: (show: boolean) => void;
}

export const useConfirmPasswordWithdrawModalStore = create<ConfirmPasswordWithdrawModalState>((set) => ({
  show: false,
  setShow: (show) => set({ show }),
  showWarning: false,
  setShowWarning: (show) => set({ showWarning: show }),
}));