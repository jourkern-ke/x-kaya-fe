'use client';

import { useEffect, useCallback } from 'react';
import { bankAPI } from '@/app/services/bank';
import { usePromotionsStore } from '@/app/zustand/promotionsStore';
import { toastCustom } from '../components/toast/custom';

function usePromotion() {
  const {
    promotions,
    loading,
    error,
    setPromotions,
    setLoading,
    setError,
    clearError,
  } = usePromotionsStore();

  useEffect(() => {
    if (!promotions || promotions.length === 0) fetchPromotions();
  }, [promotions]);

  const fetchPromotions = useCallback(async () => {
    try {
      setLoading(true);
      clearError();
      const response = await bankAPI.getPromotions();

      if (response.success) {
        setPromotions(response.data);
      } else {
        setError(response.message || 'Failed to fetch promotions');
        toastCustom.error('Failed to load promotions');
      }
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.message ||
        'An error occurred while fetching promotions';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [setLoading, clearError, setPromotions, setError]);

  const getValidPromotions = useCallback(() => {
    const now = new Date();
    return promotions.filter((promotion) => {
      const startTime = new Date(promotion.startTime);
      const endTime = new Date(promotion.endTime);
      return now >= startTime && now <= endTime && promotion.status === 1;
    });
  }, [promotions]);

  return {
    promotions,
    loading,
    error,
    fetchPromotions,
    getValidPromotions,
  };
}

export default usePromotion;
