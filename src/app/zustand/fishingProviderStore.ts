import { create } from 'zustand';
import { menus } from '../utils/menu';
import { GAME_PROVIDER_ID } from '../utils/constants';

interface FishingProvider {
  providerId?: string;
  key: string | number;
  logo?: string;
  label?: string;
  icon?: string;
  provider?: string;
  button?: string;
}

interface FishingProviderState {
  provider: FishingProvider;
  setProvider: (provider: FishingProvider) => void;
  isFromMenuParent: boolean;
  setIsFromMenuParent: (value: boolean) => void;
}

export const useFishingProviderStore = create<FishingProviderState>((set) => ({
  isFromMenuParent: true,
  provider: {
    providerId: GAME_PROVIDER_ID.jili,
    label: 'JILI',
    key: 'JILI',
    icon: 'https://cdn-du.testingsystem.xyz/asset/category/fishing_sub_menu_1.png',
    button: 'https://cdn-du.testingsystem.xyz/asset/providers/jili_button.png',
    logo: 'https://cdn-du.testingsystem.xyz/asset/providers/jili_provider.png',
  },
  setProvider: (provider: FishingProvider) => set({ provider }),
  setIsFromMenuParent: (isFromMenuParent: boolean) => set({ isFromMenuParent }),
}));
