'use client';

import { useEffect, useMemo, useCallback } from 'react';
import { userAPI } from '../services/user';
import {
  BettingHistoryItem,
  BettingHistoryRequest,
} from '../services/user/types';
import { useTranslations } from 'next-intl';
import { useBettingHistoryStore } from '../zustand/bettingHistoryStore';
import { formatDateTime } from '../utils/utils';
import { formatNumber } from '../utils/format';
import { format } from 'date-fns';

function useBettingHistory() {
  const {
    data,
    pagination,
    currentPage,
    loading,
    error,
    date,
    setData,
    setPagination,
    setCurrentPage,
    setLoading,
    setError,
    clearError,
    setDate,
  } = useBettingHistoryStore();

  const t = useTranslations('userInfo.bettingHistory');

  const fetchHistory = useCallback(async (params: BettingHistoryRequest) => {
    try {
      setLoading(true);
      setError(null);

      const res = await userAPI.getBettingHistory(params);

      setData(res.data);
      setPagination(res.pagination);
    } catch (err: any) {
      setData([]);
      setError(
        err?.response?.data?.message || 'Failed to fetch betting history'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const params: BettingHistoryRequest = {
      page: currentPage,
      size: 10,
    };

    if (date?.from) {
      params.startDate = format(date.from, 'yyyy-MM-dd');
    }
    if (date?.to) {
      params.endDate = format(date.to, 'yyyy-MM-dd');
    }

    fetchHistory(params);
  }, [currentPage, date, fetchHistory]);

  const onChangeDate = (range: any) => {
    setDate(range);
    setCurrentPage(1);
  };

  const refreshHistory = () => {
    const params: BettingHistoryRequest = {
      page: currentPage,
      size: 10,
    };

    if (date?.from) {
      params.startDate = format(date.from, 'yyyy-MM-dd');
    }
    if (date?.to) {
      params.endDate = format(date.to, 'yyyy-MM-dd');
    }

    fetchHistory(params);
  };

  const convertNumberToStatus = (num: string) => {
    switch (num) {
      case 'WIN':
        return 'Win';
      case 'LOSE':
        return 'Lose';
      case 'TIE':
      case 'DRAW':
        return 'Draw';
      case 'CANCEL':
        return 'Cancel';
      default:
        return 'Unknown';
    }
  };

  const isMockAuth = process.env.NEXT_PUBLIC_MOCK_AUTH === 'true';

  const mockDataTable = useMemo(() => [
    { time: '30/03/2025 10:15', betId: 'BET-8A3F2C01', game: 'Sweet Bonanza', betAmount: '50,000', winLose: 'Win', rewards: '120,000' },
    { time: '30/03/2025 11:00', betId: 'BET-7B4E1D02', game: 'Gates of Olympus', betAmount: '100,000', winLose: 'Lose', rewards: '0' },
    { time: '29/03/2025 14:30', betId: 'BET-6C5F3E03', game: 'Starlight Princess', betAmount: '25,000', winLose: 'Win', rewards: '75,000' },
    { time: '29/03/2025 16:45', betId: 'BET-5D6G4F04', game: 'Big Bass Bonanza', betAmount: '200,000', winLose: 'Cancel', rewards: '200,000' },
    { time: '28/03/2025 09:20', betId: 'BET-4E7H5G05', game: 'Wild West Gold', betAmount: '75,000', winLose: 'Win', rewards: '225,000' },
    { time: '28/03/2025 13:10', betId: 'BET-3F8I6H06', game: 'The Dog House', betAmount: '150,000', winLose: 'Lose', rewards: '0' },
    { time: '27/03/2025 20:00', betId: 'BET-2G9J7I07', game: 'Aztec Gems', betAmount: '30,000', winLose: 'Draw', rewards: '30,000' },
    { time: '27/03/2025 22:15', betId: 'BET-1H0K8J08', game: 'Sugar Rush', betAmount: '80,000', winLose: 'Win', rewards: '320,000' },
  ], []);

  const dataTable = useMemo(() => {
    if (isMockAuth) return mockDataTable;
    if (!data) return [];
    return data.map((item: BettingHistoryItem) => ({
      time: formatDateTime(item.time),
      betId: item.betId,
      game: item.gameName,
      betAmount:
        item?.validBetAmount !== 0
          ? formatNumber(item?.validBetAmount)
          : formatNumber(item?.betAmount),
      winLose: convertNumberToStatus(item.betStatus),
      rewards: formatNumber(item.reward),
    }));
  }, [data, isMockAuth, mockDataTable]);

  const pageNumbers = useMemo(() => {
    if (!pagination?.totalPages) return [];
    return Array.from({ length: pagination.totalPages }, (_, i) => i + 1);
  }, [pagination]);

  return {
    data,
    dataTable,
    pagination,
    loading,
    error,
    clearError,
    refreshHistory,
    currentPage,
    setCurrentPage,
    date,
    setDate: onChangeDate,
    pageNumbers,
  };
}

export default useBettingHistory;
