'use client';

import { create } from 'zustand';

export type PaymentMethod = "bank" | "ewallet" | "wallet" | "qrcode";

interface MethodDepositSelectedState {
  methodSelected: PaymentMethod;
  setMethodSelected: (key: PaymentMethod) => void;
}

export const useMethodDepositSelectedStore = create<MethodDepositSelectedState>((set) => ({
  methodSelected: 'bank',
  setMethodSelected: (key) => set({ methodSelected: key }),
}));


