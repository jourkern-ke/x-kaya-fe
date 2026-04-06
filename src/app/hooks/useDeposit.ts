'use client';

import { useEffect, useCallback, useState } from 'react';
import { bankAPI } from '@/app/services/bank';
import {
  DepositMethodRequest,
  PaymentType,
  CreateDepositRequest,
} from '@/app/services/bank/types';
import { useDepositStore } from '@/app/zustand/depositStore';
import usePromotion from './usePromotion';
import { toastCustom } from '../components/toast/custom';
import { useAuth } from '../providers/AuthProvider';
import { useWarningDepositModalStore } from '@/app/zustand/warningDepositModalStore';

function useDeposit() {
  const {
    depositBankMethods,
    depositQrcodeMethods,
    depositEWalletMethods,
    setDepositBankMethods,
    setDepositQrcodeMethods,
    setDepositEWalletMethods,
  } = useDepositStore();

  const { promotions } = usePromotion();
  const [loading, setLoading] = useState(false);
  const { userInfo, getUserInfoSilent } = useAuth();
  const { setShowModal, setOnConfirm, setOnCancel, setIsWarningClear } =
    useWarningDepositModalStore();

  useEffect(() => {
    getBankDepositBankMethods();
    getBankDepositQrcodeMethods();
    getBankDepositEWalletMethods();
  }, []);

  const getCurrentPromotionId = (user?: any): string | undefined => {
    return (
      user?.currentPromotion?.promotionId ||
      (user?.currentPromotion as any)?.promotionID
    );
  };

  const checkBonusBalance = (promotionId: string, user?: any) => {
    const currentPromoId = getCurrentPromotionId(user || userInfo);

    if (
      currentPromoId != null &&
      promotionId &&
      currentPromoId !== promotionId
    ) {
      setIsWarningClear(true);
      return true;
    }
  
    return false;
  };


  const checkBonusAndProceed = async (
    proceedFunction: () => Promise<any>,
    promotionId: string
  ) => {
    const latestUserInfo = userInfo;

    if (checkBonusBalance(promotionId, latestUserInfo)) {
      return new Promise((resolve, reject) => {
        setOnConfirm(async () => {
          try {
            const result = await proceedFunction();
            resolve(result);
          } catch (err) {
            reject(err);
          } finally {
            setOnConfirm(null);
            setOnCancel(null);
          }
        });
        setOnCancel(() => {
          resolve(null);
          setOnConfirm(null);
          setOnCancel(null);
        });
        setShowModal(true);
      });
    }
  
    return await proceedFunction();
  };

  const getBankDepositBankMethods = useCallback(
    async (
      params: DepositMethodRequest = {
        paymentType: PaymentType.BANK,
        direction: 1,
      }
    ) => {
      try {
        const response = await bankAPI.getBankWithMethods(params);
        if (response.success) {
          setDepositBankMethods(response.data);
        }
      } catch (err: any) {
        const errorMessage =
          err?.response?.data?.message ||
          'An error occurred while fetching deposit methods';
        console.log(errorMessage);
      }
    },
    []
  );

  const getBankDepositQrcodeMethods = useCallback(
    async (
      params: DepositMethodRequest = {
        paymentType: PaymentType.QRCODE,
        direction: 1,
      }
    ) => {
      try {
        const response = await bankAPI.getBankWithMethods(params);

        if (response.success) {
          setDepositQrcodeMethods(response.data);
        }
      } catch (err: any) {
        const errorMessage =
          err?.response?.data?.message ||
          'An error occurred while fetching deposit methods';
        console.log(errorMessage);
      }
    },
    []
  );

  const getBankDepositEWalletMethods = useCallback(
    async (
      params: DepositMethodRequest = {
        paymentType: PaymentType.EWALLET,
        direction: 1,
      }
    ) => {
      try {
        const response = await bankAPI.getBankWithMethods(params);

        if (response.success) {
          setDepositEWalletMethods(response.data);
        }
      } catch (err: any) {
        const errorMessage =
          err?.response?.data?.message ||
          'An error occurred while fetching deposit methods';
        console.log(errorMessage);
      }
    },
    []
  );

  const createDeposit = useCallback(
    async (depositData: CreateDepositRequest | FormData) => {
      try {
        setLoading(true);
        await getUserInfoSilent();
        const response = await bankAPI.createDeposit(depositData);

        if (response.success) {
          return response;
        } else {
          toastCustom.error(response.message || 'Failed to create deposit');
          throw new Error(response.message || 'Failed to create deposit');
        }
      } catch (err: any) {
        const errorMessage =
          err?.response?.data?.message ||
          err?.message ||
          'An error occurred while creating deposit';
        toastCustom.error(errorMessage);
        throw new Error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [getUserInfoSilent]
  );

  return {
    promotions,
    loading,
    depositBankMethods,
    depositQrcodeMethods,
    depositEWalletMethods,
    createDeposit,
    checkBonusAndProceed,
    checkBonusBalance,
    getBankDepositBankMethods,
    getBankDepositQrcodeMethods,
    getBankDepositEWalletMethods,
  };
}

export default useDeposit;
