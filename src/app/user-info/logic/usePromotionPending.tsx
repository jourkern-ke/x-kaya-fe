'use client';

import { useAuth } from '@/app/providers/AuthProvider';
import { bankAPI } from '@/app/services/bank';
import { usePromotionsPendingStore } from '@/app/zustand/promotionPendingStore';
import { useEffect, useRef, useState } from 'react';

const PENDING_POLL_INTERVAL_MS = 8_000;
const BALANCE_POLL_WHEN_PENDING_MS = 5_000;
let sharedPollIntervalId: number | null = null;
let sharedPollRefCount = 0;
let sharedBalancePollIntervalId: number | null = null;
let sharedBalancePollRefCount = 0;

function stopBalancePoll() {
  if (sharedBalancePollIntervalId !== null) {
    window.clearInterval(sharedBalancePollIntervalId);
    sharedBalancePollIntervalId = null;
  }
}

const getBalanceCurrentRef = {
  current: (): Promise<unknown> => Promise.resolve(),
};

function usePromotionPending() {
  const { userInfo, getBalance } = useAuth();
  const [loading, setLoading] = useState(false);
  const getBalanceRef = useRef(getBalance);
  getBalanceRef.current = getBalance;
  getBalanceCurrentRef.current = () => Promise.resolve(getBalanceRef.current());
  const {
    promotionsPending,
    setPromotionsPending,
    promotionsWithPaymentMethod,
    setPromotionsWithPaymentMethod,
  } = usePromotionsPendingStore();
  const pendingCountRef = useRef<number>(0);
  const getPromotionPendingRef = useRef<() => Promise<void>>(() => Promise.resolve());

  const isMockAuth = process.env.NEXT_PUBLIC_MOCK_AUTH === 'true';

  const getPromotionPending = async () => {
    if (isMockAuth || loading || !userInfo) return;
    setLoading(true);
    try {
      const resp = await bankAPI.getPromotionsPending();
      const newList = resp.data ?? [];
      const prevCount = pendingCountRef.current;
      pendingCountRef.current = Array.isArray(newList) ? newList.length : 0;
      setPromotionsPending(newList);
      if (pendingCountRef.current !== prevCount) {
        void getBalance();
      }
      if (newList.length > 0 && sharedBalancePollIntervalId === null) {
        sharedBalancePollIntervalId = window.setInterval(() => {
          void getBalanceCurrentRef.current();
        }, BALANCE_POLL_WHEN_PENDING_MS);
      }
      if (newList.length === 0) {
        stopBalancePoll();
      }
    } catch (error) {
      console.log('Something went wrong ', error);
    } finally {
      setLoading(false);
    }
  };

  const getPromotionWithPaymentMethod = async (id: string) => {
    if (isMockAuth || loading || !userInfo) return;
    setLoading(true);
    try {
      const resp = await bankAPI.getPromotionsWithPaymentMethod(id);
      setPromotionsWithPaymentMethod(resp.data);
    } catch (error) {
      console.log('Something went wrong ', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPromotionPending();
  }, []);

  getPromotionPendingRef.current = getPromotionPending;

  useEffect(() => {
    if (!userInfo) return;
    const hasPending = Array.isArray(promotionsPending) && promotionsPending.length > 0;
    if (!hasPending) {
      if (sharedPollRefCount === 0 && sharedPollIntervalId) {
        window.clearInterval(sharedPollIntervalId);
        sharedPollIntervalId = null;
      }
      return;
    }
    sharedPollRefCount += 1;
    if (sharedPollRefCount === 1) {
      sharedPollIntervalId = window.setInterval(() => {
        void getPromotionPendingRef.current();
      }, PENDING_POLL_INTERVAL_MS);
    }
    return () => {
      sharedPollRefCount -= 1;
      if (sharedPollRefCount <= 0) {
        sharedPollRefCount = 0;
        if (sharedPollIntervalId) {
          window.clearInterval(sharedPollIntervalId);
          sharedPollIntervalId = null;
        }
      }
    };
  }, [userInfo, promotionsPending?.length]);

  useEffect(() => {
    sharedBalancePollRefCount += 1;
    return () => {
      sharedBalancePollRefCount -= 1;
      if (sharedBalancePollRefCount <= 0) {
        sharedBalancePollRefCount = 0;
        stopBalancePoll();
      }
    };
  }, []);

  return {
    promotionsPending,
    setPromotionsPending,
    getPromotionPending,
    getPromotionWithPaymentMethod,
    promotionsWithPaymentMethod,
  };
}

export default usePromotionPending;
