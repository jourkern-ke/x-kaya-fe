'use client';

import { useLanguageStore } from '../app/zustand/languageStore';

export default function getLang() {
  // For client-side usage, use the hook
  if (typeof window !== 'undefined') {
    return useLanguageStore.getState().currentLang;
  }
  // For server-side, fallback to 'id'
  return 'id';
}