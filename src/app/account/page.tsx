'use client';

import React, { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaChevronRight, FaGear } from 'react-icons/fa6';
import { methodsDeposit } from '../user-info/components/Deposit';
import { methodsWithdraw } from '../user-info/components/WithdrawAccount';
import { useMethodDepositSelectedStore } from '../zustand/methodDepositSelectedStore';
import { useUserStore } from '../zustand/userStore';
import { useAuth } from '../providers/AuthProvider';
import { formatNumber } from '../utils/format';
import { bottomSheetLanguageStore } from '../zustand/bottomSheetLanguageStore';

export default function AccountPage() {
  const { logout } = useAuth();
  const { userInfo, clearUser } = useUserStore();
  const { isLogined, isLoading } = useAuth();
  const t = useTranslations('Account');
  const locale = useLocale();
  const tDeposit = useTranslations('userInfo.deposit');
  const tWithdraw = useTranslations('userInfo.withdrawAccount');
  const { methodSelected, setMethodSelected } = useMethodDepositSelectedStore();
  const router = useRouter();
  // const { currentLang, setCurrentLang } = useLanguageStore();
  const [mounted, setMounted] = useState(false);
  const { showModal, setShowModal } = bottomSheetLanguageStore();
  const [isLogout, setIsLogout] = useState(false);

  const handleDepositClick = (method: any) => {
    console.log('method', method);
    if (method.key === 'bank') {
      setMethodSelected('bank');
    } else if (method.key === 'qrcode') {
      setMethodSelected('qrcode');
    } else if (method.key === 'ewallet') {
      setMethodSelected('ewallet');
    } else if (method.key === 'wallet') {
      setMethodSelected('wallet');
    }
    router.push(`/deposit`);
  };

  const handleWithdrawClick = (method: any) => {
    const backUrl = window.location.pathname + window.location.search;
    const encodedBackUrl = encodeURIComponent(backUrl);
    router.push(`/withdraw?back=${encodedBackUrl}`);
  };

  const handleTransactionHistoryClick = () => {
    router.push('/transaction-history');
  };

  const handleBettingHistoryClick = () => {
    router.push('/betting-history');
  };

  const handleLogoutClick = () => {
    clearUser();
    setIsLogout(true);
    logout();
  };

  const handleLanguageClick = () => {
    setShowModal(true);
  };

  const handleChangePassword = () => {
    router.push('/change-password');
  };

  const handleSupport = () => {
    router.push('/information-center');
  };

  const currentLanguageLabel =
    locale === 'en'
      ? 'English'
      : locale === 'id'
        ? 'Indonesia'
        : locale === 'vi'
          ? 'Tieng Viet'
          : locale.toUpperCase();

  useEffect(() => {
    if (!isLogined && !isLoading && !isLogout) {
      router.push('/login');
    }
  }, [isLogined, isLoading, router]);

  useEffect(() => {
    setMounted(true);
    if (window.innerWidth >= 768) {
      router.replace('/user-info');
    }
  }, []);

  if (isLoading || !isLogined) return;

  return (
    <div
      className="h-screen bg-black text-white relative overflow-hidden"
      style={{
        backgroundImage: "url('/asset/images/account_bg.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}>
      {/* User Profile Section */}
      <button
        onClick={() => router.push('/personal-information')}
        className="h-[84px] z-10 absolute top-[20px] left-0 right-0 flex items-center justify-between px-3">
        <div className="flex items-center gap-4">
          <div className="w-[60px] h-[60px] rounded-full bg-gray-600 flex items-center justify-center overflow-hidden">
            <Image
              src={
                userInfo?.avatar ||
                'https://cdn-du.testingsystem.xyz/asset/images/avatar.png'
              }
              alt="User Avatar"
              width={60}
              height={60}
              className="object-cover"
              onError={(e) => {}}
            />
          </div>
          <div className="flex flex-col items-start">
            <h3 className="text-white text-lg">{userInfo?.screenName || ''}</h3>
          </div>
        </div>
        <div className="text-white rounded-full bg-transparent h-8 w-8 flex justify-center items-center">
          <FaGear size={16} />
        </div>
      </button>
      <div className="absolute top-[116px] left-0 right-0 z-10 text-center">
        <p className="text-white/80 text-sm">Total balance</p>
        <p className="text-white font-bold text-[44px] leading-none mt-1">
          {formatNumber(Math.trunc(Number(userInfo?.userBalance?.balance || 0)))}{' '}
          {userInfo?.userBalance?.currencyCode || 'IDR'}
        </p>
      </div>
      <div
        className="absolute top-[106px] left-3 right-3 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%)',
        }}
      />
      {userInfo && (
        <div className="mt-[210px] px-3 space-y-2 h-[calc(100vh-292px)] overflow-y-auto ">
          <div className="space-y-3 bg-[#fff] rounded-lg px-2.5 py-2">
            <div className="flex items-center justify-between py-2 ">
              <div className="flex items-center gap-2">
                <Image
                  src="/asset/icons/deposit_icon.svg"
                  alt="bank"
                  width={20}
                  height={20}
                />
                <span className="text-black text-sm  ">
                  {t('menu.deposit')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2  rounded-lg ">
              {methodsDeposit.map((method) => (
                <div
                  key={method.key}
                  onClick={() => {
                    handleDepositClick(method);
                  }}
                  className="flex flex-col items-center bg-[#F2F2F2] rounded-lg gap-1 py-3 ">
                  <Image
                    src={method.icon}
                    alt={method.label}
                    width={20}
                    height={20}
                  />
                  <span className="text-black text-xs text-center">
                    {tDeposit(`${method.label}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 bg-[#fff] rounded-lg px-2.5 py-2">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <Image
                  src="/asset/icons/withdrawal_icon.svg"
                  alt="bank"
                  width={20}
                  height={20}
                />
                <span className="text-black text-sm  ">
                  {t('menu.withdraw')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-lg">
              {methodsWithdraw.map((method) => (
                <div
                  key={method.key}
                  onClick={() => {
                    handleWithdrawClick(method);
                  }}
                  className="flex flex-col items-center bg-[#F2F2F2] rounded-lg gap-1 py-3 ">
                  <Image
                    src={method.icon}
                    alt={method.label}
                    width={20}
                    height={20}
                  />
                  <span className="text-black text-xs text-center">
                    {tWithdraw(`${method.label}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#fff] rounded-lg overflow-hidden">
            <button
              onClick={handleTransactionHistoryClick}
              className="w-full flex items-center justify-between px-2.5 py-4 border-b border-[#EAEAEA] cursor-pointer">
              <div className="flex items-center gap-3">
                <Image
                  src="/asset/icons/transaction_icon.svg"
                  alt="bank"
                  width={20}
                  height={20}
                />
                <span className="text-black text-sm">
                  {t('menu.transactionHistory')}
                </span>
              </div>
              <FaChevronRight size={14} className="text-[#7A7A7A]" />
            </button>

            <button
              onClick={handleBettingHistoryClick}
              className="w-full flex items-center justify-between px-2.5 py-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <Image
                  src="/asset/icons/bettinghistory_icon.svg"
                  alt="bank"
                  width={20}
                  height={20}
                />
                <span className="text-black text-sm">
                  {t('menu.bettingHistory')}
                </span>
              </div>
              <FaChevronRight size={14} className="text-[#7A7A7A]" />
            </button>
          </div>

          <div className="bg-[#fff] rounded-lg overflow-hidden">
            <button
              onClick={handleChangePassword}
              className="w-full flex items-center justify-between px-2.5 py-4 border-b border-[#EAEAEA] cursor-pointer">
              <div className="flex items-center gap-3">
                <Image
                  src="/asset/icons/changepass_icon.svg"
                  alt="bank"
                  width={20}
                  height={20}
                  className="text-white "
                />
                <span className="text-black text-sm">
                  {t('menu.changePassword')}
                </span>
              </div>
              <FaChevronRight size={14} className="text-[#7A7A7A]" />
            </button>

            <button
              onClick={handleLanguageClick}
              className="w-full flex items-center justify-between px-2.5 py-4 border-b border-[#EAEAEA] cursor-pointer">
              <div className="flex items-center gap-3">
                <Image
                  src="/asset/icons/lang_icon.svg"
                  alt="bank"
                  width={20}
                  height={20}
                />
                <span className="text-black text-sm">{t('menu.language')}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#7A7A7A] text-sm">{currentLanguageLabel}</span>
                <FaChevronRight size={14} className="text-[#7A7A7A]" />
              </div>
            </button>

            <button
              onClick={handleSupport}
              className="w-full flex items-center justify-between px-2.5 py-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <Image
                  src="/asset/icons/helpcenter_icon.svg"
                  alt="bank"
                  width={20}
                  height={20}
                  className="text-white "
                />
                <span className="text-black text-sm">{t('menu.support')}</span>
              </div>
              <FaChevronRight size={14} className="text-[#7A7A7A]" />
            </button>
          </div>

          <div
            onClick={handleLogoutClick}
            className="flex items-center w-[123px] h-[52px] justify-center  bg-transparent rounded-lg cursor-pointer mb-2 mx-auto">
            <div className="flex items-center gap-3">
              <span className="text-[#E11D48] text-sm  ">{t('menu.logout')}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
