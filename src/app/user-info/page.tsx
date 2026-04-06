'use client';
import React, { useEffect, Suspense } from 'react';
import UserSidebar from './components/UserSidebar';
import PersonalInformation from './components/PersonalInformation';
import WithdrawAccount from './components/WithdrawAccount';
import Deposit from './components/Deposit';
import BettingHistory from './components/BettingHistory';
import TransactionHistory from './components/TransactionHistory';
import { useAuth } from '../providers/AuthProvider';
import { useRouter, useSearchParams } from 'next/navigation';
import TextGradient from '../components/TextGradient';
import { useTranslations } from 'next-intl';
import usePromotionPending from './logic/usePromotionPending';
import { useIsMobile } from '../components/login/useIsMobile';

function UserInfoContent() {
  const { isLogined, isLoading, getBalance } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations('userInfo.sidebar');
  const isMobile = useIsMobile();
  const getBalanceRef = React.useRef(getBalance);
  getBalanceRef.current = getBalance;
  usePromotionPending();

  useEffect(() => {
    if (!isMobile) return;
    router.replace('/account');
  }, [isMobile, router]);

  const activeTab = searchParams.get('tab') || 'account';

  React.useEffect(() => {
    if (!isLogined) return;
    void getBalanceRef.current();
  }, [isLogined, activeTab]);

  const setActiveTab = (tab: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tab);
    if (tab === 'withdraw') {
      const backUrl = window.location.pathname + window.location.search;
      const encodedBackUrl = encodeURIComponent(backUrl);
      params.set('back', encodedBackUrl);
    }
    router.push(`/user-info?${params.toString()}`);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'account':
        return <PersonalInformation />;
      case 'transaction':
        return <TransactionHistory />;
      case 'withdraw':
        return <WithdrawAccount />;
      case 'deposit':
        return <Deposit />;
      case 'betting':
        return <BettingHistory />;
      default:
        return <PersonalInformation />;
    }
  };

  // useEffect(() => {
  //   if (!isLogined && !isLoading) {
  //     router.push('/home');
  //   }
  // }, [isLogined, isLoading, router]);

  // if (isLoading || !isLogined) return null;

  return (
    <div className="pb-5 bg-black pt-36 overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/asset/images/bg_userinfo.png')" }}>
      <div className="w-2/3 mx-auto h-[calc(100vh-9rem-1.25rem)] px-4 overflow-auto no-scrollbar">
        <div className="md:flex hidden gap-1 h-fit items-stretch ">
          <div className="w-[30%] flex-shrink-0 h-full overflow-auto no-scrollbar">
            <UserSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
          <div className="flex-1 rounded-lg px-6 pb-4 h-full overflow-auto no-scrollbar">
            <TextGradient variant="solid-blue" className=" font-bold text-xl md:flex hidden mb-4">
              {t(activeTab === 'betting' ? 'history' : activeTab)}
            </TextGradient>
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

function UserInfoLoading() {
  return <div className="min-h-screen bg-black pt-36"></div>;
}

export default function UserInfoPage() {
  return (
    <Suspense fallback={<UserInfoLoading />}>
      <UserInfoContent />
    </Suspense>
  );
}
