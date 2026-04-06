import { useCallback } from 'react';
import { useAuth } from '../providers/AuthProvider';
import { useUserStore } from '../zustand/userStore';
import { useRouter } from 'next/navigation';
import { useIsMobile } from '../components/login/useIsMobile';
import { useLoadingModalStore } from '../zustand/loadingModalStore';

export const useAuthAction = () => {
  const { isLogined, isLoading } = useAuth();
  const { setLoading: setLoadingGlobal } = useLoadingModalStore();
  const { userInfo } = useUserStore();
  const router = useRouter();
  const isMobile = useIsMobile();

  const executeAuthAction = useCallback(
    (action: () => void) => {
      if (isLoading) {
        return;
      }

      if (!isLogined) {
        router.push('/login');
        return;
      }

      const balance = userInfo?.userBalance?.balance || 0;

      if (balance <= 0) {
        router.push(
          isMobile ? '/deposit' : '/user-info?tab=deposit&method=bank'
        );
        return;
      }

      action();
    },
    [isLogined, isLoading, userInfo, router, isMobile]
  );

  return { executeAuthAction, setLoadingGlobal };
};
