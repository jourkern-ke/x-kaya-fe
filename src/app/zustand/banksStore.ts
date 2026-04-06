'use client';

import { create } from 'zustand';
import { Bank } from '../services/user/types';

interface BanksState {
  banks: Bank[];
  setBanks: (banks: Bank[]) => void;
}

export const useBanksStore = create<BanksState>((set) => ({
  banks: [],
  setBanks: (banks) => set({ banks: banks }),
}));


