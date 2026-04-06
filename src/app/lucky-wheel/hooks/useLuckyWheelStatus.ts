'use client';

import { useQuery } from '@tanstack/react-query';
import axiosClient from '@/app/services/axiosClient';
import { PRIZES } from '../shared';

export type LuckyWheelOutcome = {
  id: string;
  label: string;
  amount: number;
  weight: number;
};

type LuckyWheelStatusResponse = {
  code: number;
  success: boolean;
  message: string;
  data?: {
    canSpin?: boolean;
    hasSpunToday?: boolean;
    isEligible?: boolean;
    totalSpins?: number;
    usedSpins?: number;
    outcomes?: LuckyWheelOutcome[];
  };
};

const DEFAULT_OUTCOMES: LuckyWheelOutcome[] = PRIZES.map((label, index) => ({
  id: `fallback-${index}`,
  label,
  amount: 0,
  weight: 1,
}));

const fetchLuckyWheelStatus = async () => {
  const res = await axiosClient.get<LuckyWheelStatusResponse>('/lucky-wheel/status');
  const payload = res as unknown as LuckyWheelStatusResponse;
  const data = payload?.data;
  const canSpinFromApi = Boolean(data?.canSpin ?? false);
  const isEligible = Boolean(data?.isEligible ?? false);
  const hasSpunToday = Boolean(data?.hasSpunToday ?? false);
  const totalSpins = Number(data?.totalSpins ?? 0);
  const usedSpins = Number(data?.usedSpins ?? 0);

  // Active spin only when all business rules are satisfied:
  // 1) eligible today (includes successful deposit requirement),
  // 2) still has remaining spins today,
  // 3) has not used today's spin yet (reset handled by BE at 00:00 system time).
  const hasRemainingSpins = totalSpins > usedSpins;
  const canSpinByRules = isEligible && hasRemainingSpins && !hasSpunToday;
  const canSpin = canSpinFromApi && canSpinByRules;

  return {
    canSpin,
    isEligible,
    hasSpunToday,
    totalSpins,
    usedSpins,
    outcomes:
      Array.isArray(data?.outcomes) && data.outcomes.length > 0
        ? data.outcomes
        : DEFAULT_OUTCOMES,
  };
};

export default function useLuckyWheelStatus() {
  const query = useQuery({
    queryKey: ['luckyWheelStatus'],
    queryFn: fetchLuckyWheelStatus,
    staleTime: 30 * 1000,
  });

  return {
    canSpin: query.data?.canSpin ?? false,
    isEligible: query.data?.isEligible ?? false,
    hasSpunToday: query.data?.hasSpunToday ?? false,
    totalSpins: query.data?.totalSpins ?? 0,
    usedSpins: query.data?.usedSpins ?? 0,
    outcomes: query.data?.outcomes ?? DEFAULT_OUTCOMES,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
