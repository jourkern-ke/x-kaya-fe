'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import { useCookie } from 'react-use';
import { COOKIE_KEY } from '../utils/keys';
import { ROUTES } from '../utils/routes';
import { authAPI } from '../services/auth';
import type {
  LoginPayload,
  User,
  RegisterPayload,
} from '../services/auth/types';
import { useUserStore } from '../zustand/userStore';
import { useAddBankAccountModalStore } from '../zustand/addBankAccountModalStore';
import { useLoadingModalStore } from '../zustand/loadingModalStore';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { settingAPI } from '../services/setting';
import { SiteSetting } from '../services/setting/type';
import { AUTH_LOGOUT_EVENT } from '../utils/authEvents';

type TUser = User;
export const USER_INFO_QUERY_KEY = ['auth', 'me'] as const;

type AuthType = {
  userInfo?: TUser;
  isLogined: boolean;
  isLoading: boolean;
  logout: () => void;
  register: (payload: RegisterPayload) => Promise<unknown>;
  login: (payload: LoginPayload) => Promise<unknown>;
  getUserInfo: () => Promise<User | void>;
  getUserInfoSilent: () => Promise<User | void>;
  setToken: (token: string) => void;
  getBalance: () => Promise<User | void>;
};
const AuthContext = React.createContext<AuthType | null>(null);

// const IDLE_TIMEOUT = 10 * 60 * 1000;

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const isMockAuth = process.env.NEXT_PUBLIC_MOCK_AUTH === 'true';
  const nav = useRouter();
  const [token, setToken, clearToken] = useCookie(COOKIE_KEY.token);
  const { setUserInfo, clearUser, userInfo } = useUserStore();
  const queryClient = useQueryClient();
  const { setShow, show } = useAddBankAccountModalStore();
  const [isLoading, setIsLoading] = useState(true);
  const { setSetting } = useLoadingModalStore();
  // const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  // const eventsRef = useRef([
  //   'mousedown',
  //   'mousemove',
  //   'keypress',
  //   'scroll',
  //   'touchstart',
  //   'touchmove',
  //   'click',
  //   'keydown',
  // ]);

  const isLogined = useMemo(() => {
    return !!token && !!userInfo;
  }, [token, userInfo]);

  const buildMockUser = useCallback(
    (username?: string): User => ({
      userId: 'mock-user-id',
      username: username || 'mockuser',
      screenName: username || 'UI Tester',
      email: 'mock@local.test',
      phone: '081234567890',
      avatar: '',
      userBank: {
        bankId: 'mock-bank',
        bankName: 'Mock Bank',
        bankCode: 'MOCK',
        accountNumber: '0000000000',
        accountHolderName: username || 'UI Tester',
        bankImageUrl: '',
        maxDepositAmount: 100000000,
        maxWithdrawalAmount: 100000000,
        minDepositAmount: 10000,
        minWithdrawalAmount: 10000,
      },
      userBalance: {
        balance: 1500000,
        currencyCode: 'IDR',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }),
    []
  );

  // Fetch site settings
  useQuery({
    queryKey: ['siteSetting'],
    queryFn: async () => {
      const res: any = await settingAPI.getSiteSetting();
      setSetting(res?.data as SiteSetting);
      return res;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });

  // const resetIdleTimeout = useCallback(() => {
  //   if (timeoutRef.current) {
  //     clearTimeout(timeoutRef.current);
  //   }
  //
  //   if (isLogined) {
  //     timeoutRef.current = setTimeout(() => {
  //       handleLogout();
  //     }, IDLE_TIMEOUT);
  //   }
  // }, [isLogined]);
  //
  // const handleActivity = useCallback(() => {
  //   resetIdleTimeout();
  // }, [resetIdleTimeout]);

  const fetchUserInfo = useCallback(async () => {
    try {
      if (!token) {
        return undefined;
      }
      if (isMockAuth) {
        const mockUser = userInfo || buildMockUser();
        setUserInfo(mockUser);
        return mockUser;
      }
      const res = await authAPI.getUserInfo();
      setUserInfo(res);
      return res;
    } catch (error) {
      console.error('Get user info error:', error);
      const status =
        (error as { status?: number })?.status ??
        (error as { response?: { status?: number } })?.response?.status;
      if (status === 401) {
        clearToken();
        setUserInfo(undefined);
      }
      throw error;
    }
  }, [token, isMockAuth, userInfo, buildMockUser, setUserInfo, clearToken]);

  const meQuery = useQuery({
    queryKey: USER_INFO_QUERY_KEY,
    queryFn: fetchUserInfo,
    enabled: !!token,
    staleTime: 0,
    refetchOnWindowFocus: false,
    retry: false,
  });

  const getUserInfo = useCallback(async () => {
    if (!token) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    try {
      return (await queryClient.fetchQuery({
        queryKey: USER_INFO_QUERY_KEY,
        queryFn: fetchUserInfo,
        staleTime: 0,
      })) as User | undefined;
    } finally {
      setIsLoading(false);
    }
  }, [token, queryClient, fetchUserInfo]);

  const getUserInfoSilent = useCallback(async () => {
    if (!token) {
      return;
    }
    return await fetchUserInfo();
  }, [token, fetchUserInfo]);

  const getBalance = async () => {
    try {
      if (isMockAuth) {
        return;
      }
      const res = await authAPI.getBalance();
      setUserInfo({
        ...userInfo,
        userBank: userInfo?.userBank,
        userBalance: res,
        currentPromotion: res.currentPromotion ?? userInfo?.currentPromotion,
      });
    } catch (error) {
      console.error('Balance error here:', error);
      throw error;
    }
  };

  const login = useCallback(
    async (payload: LoginPayload) => {
      try {
        if (isMockAuth) {
          const mockToken = 'mock-token';
          const mockUser = buildMockUser(payload.username);
          setToken(mockToken);
          setUserInfo(mockUser);
          return { token: mockToken };
        }
        const res = await authAPI.login(payload);

        const token = res.token;
        setToken(token);

        return res;
      } catch (error: any) {
        console.error('Login error:', error);
        const errorMessage =
          error?.response?.data?.message || error?.message || 'Gagal masuk';
        throw new Error(errorMessage);
      }
    },
    [isMockAuth, buildMockUser, setToken, setUserInfo]
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      try {
        const res = await authAPI.register(payload);
        const token = res.token;
        setToken(token);

        return res;
      } catch (error: any) {
        console.error('Register error:', error);
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          'Pendaftaran gagal';
        throw new Error(errorMessage);
      }
    },
    [setToken, getUserInfo]
  );

  const handleLogout = useCallback(async () => {
    // if (timeoutRef.current) {
    //   clearTimeout(timeoutRef.current);
    //   timeoutRef.current = null;
    // }

    await clearToken();
    await clearUser();
    clearUser();
    queryClient.clear();

    nav.push(ROUTES.home);
  }, [clearToken, clearUser, nav, queryClient]);

  useEffect(() => {
    if (!token) {
      clearUser();
      setIsLoading(false);
      queryClient.removeQueries({ queryKey: USER_INFO_QUERY_KEY });
    }
  }, [token, clearUser, queryClient]);

  useEffect(() => {
    if (!token) return;
    setIsLoading(meQuery.isFetching);
  }, [token, meQuery.isFetching]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleLogoutEvent = () => {
      handleLogout();
    };
    window.addEventListener(AUTH_LOGOUT_EVENT, handleLogoutEvent);
    return () => {
      window.removeEventListener(AUTH_LOGOUT_EVENT, handleLogoutEvent);
    };
  }, [handleLogout]);

  useEffect(() => {
    if (token) {
      if (
        userInfo &&
        (!userInfo?.userBank ||
          !userInfo?.userBank.bankId ||
          userInfo?.userBank?.bankId === '')
      ) {
        setShow(true);
      } else {
        setShow(false);
      }
    }
  }, [userInfo, show, nav, token]);

  // useEffect(() => {
  //   if (!isLogined) {
  //     if (timeoutRef.current) {
  //       clearTimeout(timeoutRef.current);
  //       timeoutRef.current = null;
  //     }
  //     return;
  //   }
  //
  //   eventsRef.current.forEach((event) => {
  //     window.addEventListener(event, handleActivity, { passive: true });
  //   });
  //
  //   resetIdleTimeout();
  //
  //   return () => {
  //     if (timeoutRef.current) {
  //       clearTimeout(timeoutRef.current);
  //     }
  //
  //     eventsRef.current.forEach((event) => {
  //       window.removeEventListener(event, handleActivity);
  //     });
  //   };
  // }, [isLogined, handleActivity, resetIdleTimeout]);

  return (
    <AuthContext.Provider
      value={{
        userInfo,
        login,
        register,
        logout: handleLogout,
        getUserInfo,
        getUserInfoSilent,
        setToken,
        getBalance,
        isLogined,
        isLoading,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthProvider, useAuth };
