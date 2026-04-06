import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { authAPI } from '../services/auth';
import { useUserStore } from '../zustand/userStore';
import { useCookie } from 'react-use';
import { COOKIE_KEY } from '../utils/keys';

export function useUserBalance() {
  const [token] = useCookie(COOKIE_KEY.token);
  const { setUserInfo } = useUserStore();

  const query = useQuery({
    queryKey: ['userBalance'],
    queryFn: authAPI.getBalance,
    staleTime: 0,
    enabled: !!token && !!useUserStore.getState().userInfo,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (!token || !query.data) return;
    const currentUser = useUserStore.getState().userInfo;
    if (!currentUser) return;

    setUserInfo({
      ...currentUser,
      userBank: currentUser?.userBank,
      userBalance: query.data,
      currentPromotion:
        query.data.currentPromotion ?? currentUser?.currentPromotion,
    });
  }, [query.data, setUserInfo, token]);

  return query;
}
