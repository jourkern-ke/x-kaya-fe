'use client';

import { useQuery } from '@tanstack/react-query';
import axiosClient from '@/app/services/axiosClient';
import { LUCKY_WINNERS, LuckyWinner } from '../shared';

type LuckyWheelHistoryParams = {
  page?: number;
  size?: number;
};

const DEFAULT_HISTORY_PARAMS: Required<LuckyWheelHistoryParams> = {
  page: 1,
  size: 10,
};

type LuckyWheelHistoryResponse = {
  code: number;
  success: boolean;
  message: string;
  data?: Array<{
    id: string;
    userId: string;
    username: string;
    resultLabel: string;
    amount: number;
    createdAt: string;
  }>;
  pagination?: {
    total: number;
    page: number;
    size: number;
    totalPages: number;
  };
};

const isTryAgainResult = (value?: string) => {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === 'try again';
};

const toDisplayTime = (value?: string) => {
  if (!value) return '--:--';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '--:--';
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
};

const toDisplayDate = (value?: string) => {
  if (!value) return '--/--/----';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '--/--/----';
  return new Intl.DateTimeFormat('en-GB').format(date);
};

const toDisplayAmount = (value: unknown) => {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `${new Intl.NumberFormat('id-ID').format(value)} IDR`;
  }
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.includes('IDR') ? value : `${value} IDR`;
  }
  return '0 IDR';
};

const toMaskedUser = (value: unknown) => {
  if (typeof value !== 'string' || value.trim().length === 0) return 'USER******';
  if (value.includes('*')) return value;
  const normalized = value.trim();
  if (normalized.length <= 3) return `${normalized}******`;
  return `${normalized.slice(0, 3)}******`;
};

const mapHistoryItem = (
  item: NonNullable<LuckyWheelHistoryResponse['data']>[number],
): LuckyWinner => {
  return {
    id: item.id,
    time: toDisplayTime(item.createdAt),
    date: toDisplayDate(item.createdAt),
    user: toMaskedUser(item.username),
    amount: toDisplayAmount(item.resultLabel || item.amount),
  };
};

const fetchLuckyWheelHistory = async (
  params: LuckyWheelHistoryParams = DEFAULT_HISTORY_PARAMS,
): Promise<LuckyWinner[]> => {
  const searchParams = new URLSearchParams();
  const page = params.page ?? DEFAULT_HISTORY_PARAMS.page;
  const size = params.size ?? DEFAULT_HISTORY_PARAMS.size;
  searchParams.append('page', page.toString());
  searchParams.append('size', size.toString());

  const endpoint = `/lucky-wheel/winners?${searchParams.toString()}`;
  const res = await axiosClient.get<LuckyWheelHistoryResponse>(endpoint);
  const payload = res as unknown as LuckyWheelHistoryResponse;
  const mapped = (payload.data ?? [])
    .filter((item) => !isTryAgainResult(item.resultLabel))
    .map(mapHistoryItem);

  return mapped;
};

export default function useLuckyWheelHistory(
  params: LuckyWheelHistoryParams = DEFAULT_HISTORY_PARAMS,
) {
  const page = params.page ?? DEFAULT_HISTORY_PARAMS.page;
  const size = params.size ?? DEFAULT_HISTORY_PARAMS.size;

  const query = useQuery<LuckyWinner[]>({
    queryKey: ['luckyWheelHistory', page, size],
    queryFn: () => fetchLuckyWheelHistory({ page, size }),
    staleTime: 30 * 1000,
  });

  return {
    winners: query.data ?? LUCKY_WINNERS,
    realWinners: query.data ?? [],
    hasRealWinners: Boolean(query.data && query.data.length > 0),
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
