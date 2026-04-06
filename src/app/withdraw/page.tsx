'use client';

import React, { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import HeaderTitleMobile from '@/app/components/HeaderTitleMobile';
import WithdrawAccount from '../user-info/components/WithdrawAccount';
import { useAuth } from '../providers/AuthProvider';
import { useRouter } from 'next/navigation';

export default function WithdrawPage() {
  const t = useTranslations('userInfo.withdrawAccount');
  const { isLogined, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLogined && !isLoading) {
      router.push('/login');
    }
  }, [isLogined, isLoading]);

  if (isLoading || !isLogined) return;

  return (
    <div className="max-h-screen bg-[#fff] text-black flex flex-col">
      <HeaderTitleMobile title={t('titleHeader')} />
      <div className="flex w-full flex-col">
        <WithdrawAccount />
      </div>
    </div>
  );
}
