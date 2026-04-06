'use client';

import { useEffect, useCallback, useState } from 'react';
import { bankAPI } from '@/app/services/bank';
import {
  DepositMethodRequest,
  PaymentType,
  CreateWithdrawRequest,
  CreateWithdrawResponse,
} from '@/app/services/bank/types';
import { useDepositStore } from '@/app/zustand/depositStore';
import { userAPI } from '../services/user';
import { useConfirmPasswordWithdrawModalStore } from '../zustand/ConfirmPasswordWithdrawModalStore';
import { toastCustom } from '../components/toast/custom';
import { useAuth } from '../providers/AuthProvider';
import { useTranslations } from 'next-intl';

function useWithdraw() {
  const { withdrawBankMethods, setWithdrawBankMethods } = useDepositStore();
  const { getBalance } = useAuth();
  const [loading, setLoading] = useState(false);
  const [loadingCheckPassword, setLoadingCheckPassword] = useState(false);
  const [error, setError] = useState('');
  const { setShow } = useConfirmPasswordWithdrawModalStore();
  const t = useTranslations('withdraw');

  useEffect(() => {
    getBankWithdrawBankMethods();
  }, []);

  const getBankWithdrawBankMethods = useCallback(
    async (
      params: DepositMethodRequest = {
        paymentType: PaymentType.BANK,
        direction: 2,
      }
    ) => {
      try {
        const response = await bankAPI.getBankWithMethods(params);

        if (response.success) {
          setWithdrawBankMethods(response.data);
        }
      } catch (err: any) {
        // Log the error but don't display it in toast since this is typically handled by the component
        console.log('errors.fetchMethods');
      }
    },
    []
  );

  const createWithdraw = useCallback(
    async (
      withdrawData: CreateWithdrawRequest
    ): Promise<CreateWithdrawResponse | null> => {
      try {
        setLoading(true);
        if (!withdrawData.paymentID || !withdrawData.originalAmount) {
          const message = t
            ? t('errors.missingFields')
            : 'Tidak ada kolom yang diperlukan untuk penarikan';
          toastCustom.error(message);
          return null;
        }

        if (withdrawData.originalAmount <= 0) {
          const message = t
            ? t('errors.invalidAmount')
            : 'Jumlah penarikan harus lebih besar dari 0';
          toastCustom.error(message);
          return null;
        }

        const response = await bankAPI.createWithdraw(withdrawData);

        if (response.success) {
          getBalance();
          const message = t
            ? t('success.requestCreated')
            : 'Permintaan penarikan berhasil dibuat';
          toastCustom.success(message);
          return response;
        }
        return null;
      } catch (err: any) {
        const defaultMessage = t
          ? t('errors.creationFailed')
          : 'Terjadi kesalahan saat membuat permintaan penarikan';
        const errorMessage =
          err?.response?.data?.message || err?.message || defaultMessage;
        toastCustom.error(errorMessage);
        console.error('Withdrawal creation error:', err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const checkPassword = async (password: string) => {
    try {
      setLoading(true);
      const response = await userAPI.checkPassword({ password });
      if (response.success) {
        setShow(false);
      }
    } catch (err: any) {
      const defaultMessage = t
        ? t('errors.passwordCheck')
        : 'Some things error';
      const errorMessage =
        err?.response?.data?.message || err?.message || defaultMessage;
      console.error('Withdrawal creation error:', err);
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
    return await userAPI.checkPassword({ password: password });
  };

  return {
    loading,
    loadingCheckPassword,
    error,
    setError,
    checkPassword,
    withdrawBankMethods,
    createWithdraw,
  };
}

export default useWithdraw;
