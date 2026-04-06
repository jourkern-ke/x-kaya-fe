'use client';

import { useLanguageStore } from '../app/zustand/languageStore';

export default function setLang(lang: string) {
  if (typeof window !== 'undefined') {
    useLanguageStore.getState().setCurrentLang(lang);
  }
}