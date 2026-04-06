'use client';

import { useCallback, useEffect, useMemo } from 'react';
import { userAPI } from '../services/user';
import {
  TransactionHistoryItem,
  TransactionHistoryRequest,
} from '../services/user/types';
import { useTranslations } from 'next-intl';
import { useTransactionHistoryStore } from '../zustand/transactionHistoryStore';
import { formatDateTime } from '../utils/utils';
import { formatNumber } from '../utils/format';

function useTransactionHistory() {
  const {
    data,
    pagination,
    filter,
    loading,
    error,
    setData,
    setPagination,
    setFilter,
    setLoading,
    setError,
    clearError,
  } = useTransactionHistoryStore();
  const t = useTranslations('userInfo.transactionHistory');

  const getTransactionHistory = useCallback(
    async (params: TransactionHistoryRequest = { page: 1, size: 10 }) => {
      try {
        setLoading(true);
        setError(null);
        const res = await userAPI.getTransactionHistory(params);
        setData(res.data);
        setPagination(res.pagination);
        return res;
      } catch (error: any) {
        setData([]);
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          'Failed to fetch transaction history';
        setError(errorMessage);
        setPagination({ page: 0, size: 10, totalPages: 0, total: 0 });
        // toastCustom.error(errorMessage);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setData, setPagination]
  );

  // Convert direction number to readable text
  const convertNumberToDirection = (num: number) => {
    switch (num) {
      case 1:
        return t('transactionTypes.deposit');
      case 2:
        return t('transactionTypes.withdraw');
      case 3:
        return t('transactionTypes.promo');
      case 4:
        return t('transactionTypes.cashback');
      case 8:
        return t('transactionTypes.minigame');
      default:
        return t('filters.all');
    }
  };

  // Convert status number to readable text
  const convertNumberToStatus = (num: number) => {
    if (num === 1) {
      return t('status.successful');
    } else if (num === 2) {
      return t('status.fail');
    } else if (num === 3 || num === 0) {
      return t('status.waiting');
    }
    return t('filters.all');
  };

  // Convert payment method
  const convertPaymentMethod = (code: string) => {
    switch (code) {
      case 'bank':
      case 'bank_transfer':
        return t('paymentMethods.banking');
      case 'qr':
      case 'qrcode':
        return t('paymentMethods.qr');
      case 'e-wallet':
      case 'ewallet':
        return t('paymentMethods.eWallet');
      case 'wallet':
        return t('paymentMethods.wallet');
      case 'lucky_wheel':
      case 'luckywheel':
        return t('paymentMethods.luckyWheel');
      default:
        return t('paymentMethods.banking');
    }
  };

  const refreshHistory = useCallback(() => {
    if (pagination) {
      getTransactionHistory(filter);
    } else {
      getTransactionHistory();
    }
  }, [pagination, getTransactionHistory]);

  const isMockAuth = process.env.NEXT_PUBLIC_MOCK_AUTH === 'true';

  const mockDataTable = useMemo(() => [
    { transactionId: 'TXN-20250330-001', time: '30/03/2025 10:15', amount: '500,000', transactionType: t('transactionTypes.deposit'), paymentMethod: t('paymentMethods.banking'), status: t('status.successful') },
    { transactionId: 'TXN-20250330-002', time: '30/03/2025 11:30', amount: '200,000', transactionType: t('transactionTypes.withdraw'), paymentMethod: t('paymentMethods.banking'), status: t('status.successful') },
    { transactionId: 'TXN-20250329-003', time: '29/03/2025 09:45', amount: '1,000,000', transactionType: t('transactionTypes.deposit'), paymentMethod: t('paymentMethods.qr'), status: t('status.waiting') },
    { transactionId: 'TXN-20250329-004', time: '29/03/2025 14:20', amount: '150,000', transactionType: t('transactionTypes.withdraw'), paymentMethod: t('paymentMethods.banking'), status: t('status.fail') },
    { transactionId: 'TXN-20250328-005', time: '28/03/2025 08:00', amount: '300,000', transactionType: t('transactionTypes.deposit'), paymentMethod: t('paymentMethods.eWallet'), status: t('status.successful') },
    { transactionId: 'TXN-20250328-006', time: '28/03/2025 16:50', amount: '750,000', transactionType: t('transactionTypes.deposit'), paymentMethod: t('paymentMethods.banking'), status: t('status.successful') },
  ], [t]);

  const dataTable = useMemo(() => {
    if (isMockAuth) return mockDataTable;
    if (!data) return [];
    return data.map((item: TransactionHistoryItem) => ({
      transactionId: item.id ?? '-',
      time: formatDateTime(item.createdAt),
      amount: formatNumber(item.amount),
      transactionType: convertNumberToDirection(item.direction),
      paymentMethod: convertPaymentMethod(item.paymentMethodCode.toLowerCase()),
      status: convertNumberToStatus(item.status),
    }));
  }, [data, isMockAuth, mockDataTable]);

  const pageNumbers = useMemo(() => {
    if (!pagination?.totalPages) return [];
    const pages = [];
    for (let i = 1; i <= pagination?.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }, [pagination]);

  useEffect(() => {
    getTransactionHistory(filter);
  }, [getTransactionHistory, filter]);

  return {
    convertNumberToStatus,
    convertNumberToDirection,
    getTransactionHistory,
    refreshHistory,
    setFilter,
    filter,
    data,
    dataTable,
    pageNumbers,
    pagination,
    loading,
    error,
    clearError,
  };
}

export default useTransactionHistory;
