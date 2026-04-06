'use client';

import NotificationBar from '@/app/home/components/NotificationBar';
import SwiperBanner from '@/app/home/components/SwiperBanner';
import LeftSidebarMobile from '../LeftSidebarMobile';
// import DepositWithdrawMobile from '@/app/home/components/DepositWithdrawMobile';

export default function HomeLayoutMobile({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="md:hidden flex flex-col h-screen pt-[64px] pb-[64px] min-h-screen text-white overflow-x-hidden overflow-y-scroll no-scrollbar md:bg-[#fff] bg-[#fff]">
        <NotificationBar />
        <div className="px-0 mt-0">
          <SwiperBanner />
        </div>
        {/* <DepositWithdrawMobile /> */}
        <LeftSidebarMobile />
        {children}
      </div>
      <div className="hidden md:block no-scrollbar">{children}</div>
    </>
  );
}
