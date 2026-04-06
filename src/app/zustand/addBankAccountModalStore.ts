import { create } from "zustand";

interface AddBankAccountModalState {
  show: boolean;
  setShow: (show: boolean) => void;
}

export const useAddBankAccountModalStore = create<AddBankAccountModalState>((set) => ({
  show: false,
  setShow: (show) => set({ show }),
}));