'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Header from '../Header';
import BottomTabBar from '../BottomTabBar';
import SupportBottomSheet from '../support/SupportBottomSheet';
import TransactionBottomSheet from '../transaction/TransactionBottomSheet';
import { useIsMobile } from '../login/useIsMobile';
import CountryLanguageBottomModal from '../CountryLanguageBottomModal';
import { cn } from '@/lib/utils';

export default function LayoutWithHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/register';
  const showBottomTabBar =
    !isAuthPage &&
    (pathname === '/home' ||
    pathname === '/lucky-wheel' ||
    pathname === '/promotion' ||
    pathname === '/account' ||
    pathname === '/rtp-slot' ||
    pathname === '/sport' ||
    pathname.includes('/live-casino') ||
    pathname.includes('/slots') ||
    pathname.includes('/fishing') ||
    pathname === '/lottery' ||
    pathname === '/cock-fight' ||
    pathname === '/quick-game' ||
    pathname === '/jackpot' ||
    pathname === '/top_sport');
  const showHeader =
    !isMobile ||
    isAuthPage ||
    pathname === '/home' ||
    pathname === '/lucky-wheel' ||
    pathname === '/rtp-slot' ||
    pathname === '/sport' ||
    pathname.includes('/live-casino') ||
    pathname.includes('/slots') ||
    pathname.includes('/fishing') ||
    pathname === '/lottery' ||
    pathname === '/cock-fight' ||
    pathname === '/quick-game' ||
    pathname === '/promotion' ||
    pathname === '/jackpot' ||
    pathname === '/top_sport';
  const canScroll =
    isAuthPage ||
    pathname === '/promotion' ||
    pathname === '/account' ||
    pathname === '/lucky-wheel' ||
    pathname === '/rtp-slot' ||
    pathname === '/jackpot' ||
    pathname === '/top_sport';
  return (
    <div
      className={cn(
        'md:bg-[#111111] bg-[#fff] h-screen flex flex-col  md:overflow-y-auto no-scrollbar',
        canScroll ? 'overflow-y-auto' : 'overflow-y-hidden'
      )}>
      {showHeader && <Header />}
      {children}
      <SupportBottomSheet />
      <TransactionBottomSheet />
      <CountryLanguageBottomModal />
      {showBottomTabBar && <BottomTabBar />}
    </div>
  );
}
