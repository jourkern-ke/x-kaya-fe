import { create } from 'zustand';
import { Promotion } from '@/app/services/bank/types';

interface PromotionsState {
  promotions: Promotion[];
  loading: boolean;
  error: string | null;
}

interface PromotionsActions {
  setPromotions: (promotions: Promotion[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  clearData: () => void;
}

type PromotionsStore = PromotionsState & PromotionsActions;

export const usePromotionsStore = create<PromotionsStore>((set) => ({
  // State
  promotions: [],
  loading: false,
  error: null,

  // Actions
  setPromotions: (promotions: Promotion[]) => set({ promotions }),
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string | null) => set({ error }),
  clearError: () => set({ error: null }),
  clearData: () => set({ promotions: [], error: null }),
}));