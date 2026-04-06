'use client';

import { useQuery } from '@tanstack/react-query';
import axiosClient from '@/app/services/axiosClient';
import { Promotion } from '@/app/services/bank/types';

interface PromotionContentsResponse {
  code: number;
  success: boolean;
  message: string;
  data: Promotion[];
}

interface PromotionContentsParams {
  size?: number;
  page?: number;
}

const fetchPromotionContents = async (
  params: PromotionContentsParams = { size: 10, page: 1 },
): Promise<Promotion[]> => {
  const res = await axiosClient.get<PromotionContentsResponse>(
    '/promotions/contents',
    { params: { size: params.size, page: params.page } },
  );
  return (res as unknown as PromotionContentsResponse).data;
};

export default function usePromotionContents(
  params: PromotionContentsParams = { size: 10, page: 1 },
) {
  const query = useQuery<Promotion[]>({
    queryKey: ['promotionContents', params.size, params.page],
    queryFn: () => fetchPromotionContents(params),
    staleTime: 5 * 60 * 1000,
  });

  return {
    promotionContents: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
