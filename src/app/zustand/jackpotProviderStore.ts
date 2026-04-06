import { create } from 'zustand';
import { menus } from '../utils/menu';

interface JackpotProvider {
  providerId?: string;
  key: string | number;
  label?: string;
  icon?: string;
  logo?: string;
  button?: string;
  platform?: string;
}

interface JackpotProviderState {
  provider: JackpotProvider;
  setProvider: (provider: JackpotProvider) => void;
}

export const useJackpotProviderStore = create<JackpotProviderState>((set) => ({
  provider: menus[0].subMenu
    ? menus[0].subMenu[0]
    : {
        label: 'JILI SLOT',
        key: 'JILISLOT',
        icon: 'https://cdn-du.testingsystem.xyz/asset/slot/slot_5.png',
        logo: 'https://cdn-du.testingsystem.xyz/asset/providers/jili_provider.png',
        button:
          'https://cdn-du.testingsystem.xyz/asset/providers/jili_button.png',
      },
  setProvider: (provider: JackpotProvider) => set({ provider }),
}));
