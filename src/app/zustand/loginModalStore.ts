import { create } from 'zustand';

interface State {
  showLogin: boolean;
  setShowLogin: (v: boolean) => void;
  showRegister: boolean;
  setShowRegister: (v: boolean) => void;
}

export const useLoginModalStore = create<State>((set) => ({
  showLogin: false,
  setShowLogin: (v: boolean) => set({ showLogin: v }),
  showRegister: false,
  setShowRegister: (v: boolean) => set({ showRegister: v }),
})); 