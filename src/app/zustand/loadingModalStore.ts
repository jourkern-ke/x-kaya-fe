import { create } from 'zustand';
import type { SiteSetting } from '../services/setting/type';

interface State {
  loading: boolean;
  setLoading: (v: boolean) => void;
  setting?: SiteSetting;
  setSetting: (v: SiteSetting) => void;
}

export const useLoadingModalStore = create<State>((set) => ({
  loading: false,
  setLoading: (v: boolean) => set({ loading: v }),
  setting: undefined,
  setSetting: (v: SiteSetting) => set({ setting: v }),
}));
