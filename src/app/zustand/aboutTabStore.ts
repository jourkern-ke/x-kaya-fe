'use client';

import { create } from 'zustand';

export type AboutTabKey = 'about' | 'privacyPolicy' | 'termsCondition' ;

interface AboutTabState {
  selected: AboutTabKey;
  setSelected: (key: AboutTabKey) => void;
}

export const useAboutTabStore = create<AboutTabState>((set) => ({
  selected: 'about',
  setSelected: (key) => set({ selected: key }),
}));


