import { create } from 'zustand';
import { menus } from '../utils/menu';
import { GAME_PROVIDER_ID } from '../utils/constants';

interface SlotsProvider {
  providerId?: string;
  key: string | number;
  label?: string;
  icon?: string;
  logo?: string;
  button?: string;
  platform?: string;
}

interface SlotsProviderState {
  provider: SlotsProvider;
  setProvider: (provider: SlotsProvider) => void;
  isFromMenuParent: boolean;
  setIsFromMenuParent: (value: boolean) => void;
}

export const defaultProvideSlot = menus[0].subMenu?.[0];

export const useSlotsProviderStore = create<SlotsProviderState>((set) => ({
  isFromMenuParent: true,
  provider: menus[0].subMenu
    ? menus[0].subMenu[0]
    : {
        providerId: GAME_PROVIDER_ID.jili,
        label: 'JILI SLOT',
        key: 'JILISLOT',
        icon: 'https://cdn-du.testingsystem.xyz/asset/slot/slot_5.png',
        logo: 'https://cdn-du.testingsystem.xyz/asset/providers/jili_provider.png',
        button:
          'https://cdn-du.testingsystem.xyz/asset/providers/jili_button.png',
      },
  setProvider: (provider: SlotsProvider) => set({ provider }),
  setIsFromMenuParent: (isFromMenuParent: boolean) => set({ isFromMenuParent }),
}));
