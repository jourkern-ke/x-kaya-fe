'use client';

import React, { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import HeaderTitleMobile from '@/app/components/HeaderTitleMobile';
import TransactionHistory from '../user-info/components/TransactionHistory';
import { useAuth } from '../providers/AuthProvider';
import { useRouter } from 'next/navigation';

export default function TransactionHistoryPage() {
  const t = useTranslations('userInfo.transactionHistory');
  const { isLogined, isLoading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isLogined && !isLoading) {
      router.push('/home');
    }
  }, [isLogined, isLoading]);

  if (isLoading || !isLogined) return;

  return (
    <div className="max-h-screen bg-[#fff] text-black flex flex-col">
      <HeaderTitleMobile title={t('title')} />
      <div className="flex w-full flex-col overflow-y-auto">
        <TransactionHistory />
      </div>
    </div>
  );
}
