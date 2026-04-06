import { create } from 'zustand';
import { DepositPending } from '@/app/services/bank/types';

interface PromotionsPendingState {
  promotionsPending: DepositPending[];
  promotionsWithPaymentMethod: any[];
}

interface PromotionsPendingActions {
  setPromotionsPending: (promotions: DepositPending[]) => void;
  setPromotionsWithPaymentMethod: (promotionsWithPaymentMethod: any[]) => void;
}

type PromotionsStore = PromotionsPendingState & PromotionsPendingActions;

export const usePromotionsPendingStore = create<PromotionsStore>((set) => ({
  // State
  promotionsPending: [],
  promotionsWithPaymentMethod: [],
  // Actions
  setPromotionsPending: (promotionsPending: DepositPending[]) =>
    set({ promotionsPending: promotionsPending }),
  setPromotionsWithPaymentMethod: (promotionsWithPaymentMethod: any[]) =>
    set({ promotionsWithPaymentMethod: promotionsWithPaymentMethod }),
}));
