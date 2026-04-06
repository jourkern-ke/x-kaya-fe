import { create } from 'zustand';
import { DepositMethod, DepositBank, BankAccount } from '@/app/services/bank/types';

interface DepositState {
  depositBankMethods: DepositMethod[];
  depositQrcodeMethods: DepositMethod[];
  depositEWalletMethods: DepositMethod[];
  withdrawBankMethods: DepositMethod[];
}

interface DepositActions {
  setDepositBankMethods: (methods: DepositMethod[]) => void;
  setDepositQrcodeMethods: (methods: DepositMethod[]) => void;
  setDepositEWalletMethods: (methods: DepositMethod[]) => void;
  setWithdrawBankMethods: (methods: DepositMethod[]) => void;
}

type DepositStore = DepositState & DepositActions;

export const useDepositStore = create<DepositStore>((set) => ({
  // State
    depositBankMethods: [],
    depositQrcodeMethods:[],
    depositEWalletMethods:[],
    withdrawBankMethods:[],
  // Actions
  setDepositBankMethods: (methods: DepositMethod[]) => set({ depositBankMethods: methods }),
  setDepositQrcodeMethods: (methods: DepositMethod[]) => set({ depositQrcodeMethods: methods }),
  setDepositEWalletMethods: (methods: DepositMethod[]) => set({ depositEWalletMethods: methods }),
  setWithdrawBankMethods: (methods: DepositMethod[]) => set({ withdrawBankMethods: methods }),
}));