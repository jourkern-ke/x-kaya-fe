'use client';

import { create } from 'zustand';

export type BottomTabKey = 'home' | 'promotions' | 'jackpot' | 'sport' | 'account' ;

interface BottomTabState {
  selected: BottomTabKey;
  setSelected: (key: BottomTabKey) => void;
}

export const useBottomTabStore = create<BottomTabState>((set) => ({
  selected: 'home',
  setSelected: (key) => set({ selected: key }),
}));


