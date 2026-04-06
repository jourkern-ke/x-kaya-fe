import { create, StateCreator } from 'zustand';
import { persist, createJSONStorage, PersistOptions } from 'zustand/middleware';
import { STORAGE_NAME } from '../utils/keys';
import { CreateDepositResponseData } from '../services/bank/types';

interface CountDownDepositState {
  bankEndTime: Date|null;
  setBankEndTime: (bankEndTime: Date|null) => void;
  bankData:CreateDepositResponseData|null;
  setBankData: (bankData:CreateDepositResponseData|null) => void;
  qrcodeEndTIme: Date|null;
  setQrcodeEndTime: (qrcodeEndTime: Date|null) => void;
  qrCodeData:CreateDepositResponseData|null;
  setQrCodeData: (qrCodeData:CreateDepositResponseData|null) => void,
  ewalletEndTime: Date|null;
  setEwalletEndTime: (ewalletEndTime: Date|null) => void;
  ewalletData: CreateDepositResponseData|null;
  setEwalletData: (ewalletData: CreateDepositResponseData|null) => void;
}

type MyPersist = (
  config: StateCreator<CountDownDepositState>,
  options: PersistOptions<CountDownDepositState>
) => StateCreator<CountDownDepositState>;

export const useCountDownDepositStore = create<CountDownDepositState>(
  (persist as MyPersist)(
    (set) => ({
      bankEndTime: null,
      setBankEndTime: (bankEndTime: Date|null) => set({ bankEndTime }),
      bankData: null,
      setBankData: (bankData:CreateDepositResponseData|null) => set({ bankData }),
      qrcodeEndTIme: null,
      setQrcodeEndTime: (qrcodeEndTime: Date|null) => set({ qrcodeEndTIme: qrcodeEndTime }),
      qrCodeData: null,
      setQrCodeData: (qrCodeData:CreateDepositResponseData|null) => set({ qrCodeData }),
      ewalletEndTime: null,
      setEwalletEndTime: (ewalletEndTime: Date|null) => set({ ewalletEndTime: ewalletEndTime }),
      ewalletData: null,
      setEwalletData: (ewalletData:CreateDepositResponseData|null) => set({ ewalletData }),
    }),
    {
      name: STORAGE_NAME.timeCountDownDeposit,
      storage: createJSONStorage(() => localStorage),
    }
  )
);