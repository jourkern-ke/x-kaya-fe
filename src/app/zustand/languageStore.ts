'use client';

import { create, StateCreator } from 'zustand';
import { persist, createJSONStorage, PersistOptions } from 'zustand/middleware';

export const LANGS = [
  {
    code: 'id',
    label: 'BHS INDONESIA',
    subLabel: 'Indonesian',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/indo.png',
  },
  {
    code: 'en',
    label: 'ENGLISH',
    subLabel: 'English',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/uk.png',
  },
  {
    code: 'ko',
    label: '한국어',
    subLabel: 'Korean',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/kr.png',
  },
  {
    code: 'zh-CN',
    label: '中文',
    subLabel: 'Chinese',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/cn.png',
  },
  {
    code: 'ja',
    label: '日本語',
    subLabel: 'Japanese',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/jp.png',
  },
  {
    code: 'th',
    label: 'ภาษาไทย',
    subLabel: 'Thai',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/th.png',
  },
  {
    code: 'my',
    label: 'မြန်မာစာ',
    subLabel: 'Burmese',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/mm.png',
  },
  {
    code: 'km',
    label: 'ភាសាខ្មែរ',
    subLabel: 'Khmer',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/kh.png',
  },
  {
    code: 'hi',
    label: 'हिन्दी',
    subLabel: 'Hindi',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/in.png',
  },
  {
    code: 'ta',
    label: 'தமிழ்',
    subLabel: 'Tamil',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/in.png',
  },
  {
    code: 'te',
    label: 'తెలుగు',
    subLabel: 'Telugu',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/in.png',
  },
  {
    code: 'bn',
    label: 'বাংলা',
    subLabel: 'Bengali',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/bd.png',
  },
  {
    code: 'pt',
    label: 'PORTUGUÊS',
    subLabel: 'Portugese',
    flag: 'https://cdn-du.testingsystem.xyz/asset/flags/pt.png',
  },
];

interface LanguageState {
  currentLang: string;
  setCurrentLang: (lang: string, onSuccess?: () => void) => void;
  getLang: () => string;
}

type MyPersist = (
  config: StateCreator<LanguageState>,
  options: PersistOptions<LanguageState>,
) => StateCreator<LanguageState>;

const VALID_LANGS = [
  'en',
  'id',
  'ko',
  'zh-CN',
  'ja',
  'th',
  'my',
  'km',
  'hi',
  'ta',
  'te',
  'bn',
  'pt',
];

const getLangFromCookie = (): string => {
  if (typeof document !== 'undefined') {
    const cookies = document.cookie.split(';');
    const langCookie = cookies.find((cookie) =>
      cookie.trim().startsWith('lang='),
    );
    if (langCookie) {
      const value = langCookie.split('=')[1].trim();
      return VALID_LANGS.includes(value) ? value : 'id';
    }
  }
  return 'id';
};

// Helper function to set cookie
const setCookie = (name: string, value: string) => {
  if (typeof document !== 'undefined') {
    document.cookie = `${name}=${value}; path=/; max-age=31536000; SameSite=Lax`;
  }
};

export const useLanguageStore = create<LanguageState>(
  (persist as MyPersist)(
    (set, get) => ({
      currentLang: getLangFromCookie(),
      setCurrentLang: (lang: string, onSuccess?: () => void) => {
        const validLang = VALID_LANGS.includes(lang) ? lang : 'id';

        set({ currentLang: validLang });
        setCookie('lang', validLang);

        if (onSuccess) {
          onSuccess();
        }
      },
      getLang: () => get().currentLang,
    }),
    {
      name: 'language-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        // After rehydrating from localStorage, sync with cookie
        if (state) {
          const cookieLang = getLangFromCookie();
          const storedLang = state.currentLang;
          // Prefer localStorage value, but sync cookie
          if (storedLang && VALID_LANGS.includes(storedLang)) {
            setCookie('lang', storedLang);
          } else if (cookieLang) {
            state.currentLang = cookieLang;
          }
        }
      },
    },
  ),
);
