'use client';

import { useQuery } from '@tanstack/react-query';
import axiosClient from '@/app/services/axiosClient';

interface PromotionDetailResponse {
  code: number;
  success: boolean;
  message: string;
  data: any;
}

const fetchPromotionDetail = async (id: string): Promise<any> => {
  const res = await axiosClient.get(`/promotions/contents/${id}`);
  return (res as unknown as PromotionDetailResponse).data;
};

export default function usePromotionDetail(id: string) {
  const query = useQuery({
    queryKey: ['promotionDetail', id],
    queryFn: () => fetchPromotionDetail(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });

  return {
    promotion: query.data ?? null,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
