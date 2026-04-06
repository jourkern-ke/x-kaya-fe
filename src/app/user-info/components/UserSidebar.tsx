import React from 'react';
import { FaUser, FaMoneyBillWave, FaHistory } from 'react-icons/fa';
import Button from '@/app/components/Button';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/app/providers/AuthProvider';
import Image from 'next/image';
import { useBettingHistoryStore } from '@/app/zustand/bettingHistoryStore';
import { useTransactionHistoryStore } from '@/app/zustand/transactionHistoryStore';

interface UserSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function UserSidebar({
  activeTab,
  setActiveTab,
}: UserSidebarProps) {
  const t = useTranslations('userInfo.sidebar');
  const { logout } = useAuth();
  const { setCurrentPage, setDate } = useBettingHistoryStore();
  const { setFilter } = useTransactionHistoryStore();

  const menuItems = [
    {
      key: 'account',
      label: t('account'),
      icon: <FaUser className="w-5 h-5" />,
    },
    {
      key: 'deposit',
      label: t('deposit'),
      icon: <FaMoneyBillWave className="w-5 h-5" />,
    },
    {
      key: 'withdraw',
      label: t('withdraw'),
      icon: <FaMoneyBillWave className="w-5 h-5" />,
    },
    {
      key: 'betting',
      label: t('history'),
      icon: <FaHistory className="w-5 h-5" />,
    },
    {
      key: 'transaction',
      label: t('transaction'),
      icon: <FaHistory className="w-5 h-5" />,
    },
  ];

  return (
    <div className="bg-[#fff] rounded-lg py-6 px-4">
      <div className="space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.key}
            onClick={() => {
              setActiveTab(item.key);
              if (item.key === 'betting') {
                setCurrentPage(1);
                setDate({
                  to: new Date(),
                  from: new Date(),
                });
              }

              if (item.key === 'transaction') {
                setFilter({
                  page: 1,
                  size: 10,
                  status: undefined,
                  direction: undefined,
                });
              }
            }}
            variant={'transparent'}
            style={
              item.key === activeTab
                ? {
                    background:
                      'linear-gradient(90deg, #0095E6, #88D3FC), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                  }
                : undefined
            }
            className={`w-full flex !justify-start !items-start gap-3  !h-[48px] rounded-lg transition-colors !font-semibold ${
              item.key === activeTab ? '!text-white' : '!text-[#555555]'
            }`}>
            <p>{item.label}</p>
          </Button>
        ))}

       
      </div>

      <div
        className="w-full h-[2px] my-8"
        style={{
          background:
            'linear-gradient(270deg, rgba(47, 41, 26, 0) 0%, rgba(184, 228, 244, 1) 50%, rgba(47, 41, 26, 0) 100%)',
        }}
      />

      <div
        className="rounded-lg p-4 backdrop-blur-[18px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/asset/banner/banner-card-game.png')",
          filter: 'drop-shadow(0 2px 16px rgba(248,248,248,0.06))',
        }}>
        <div className="flex items-center gap-3 mb-3">
          <Image
            src="/asset/icons/shield.svg"
            alt="icon"
            height={24}
            width={24}
            className="w-6 h-6 text-[#0095E6]"
          />
          <h3 className="text-[#5E5E5E] font-semibold">{t('connect')}</h3>
        </div>
        <p className="text-[#5E5E5E] text-sm leading-relaxed">
          {t('provideBankAccount')}{' '}
        </p>
      </div>
      <Button
          onClick={() => {
            logout();
          }}
          variant={'transparent'}
          className={`w-full flex !justify-center bg-[#FFF5F5] !items-center mt-4 gap-3 !h-[48px] rounded-lg transition-colors !font-semibold !text-[#E11D48]`}>
          <p>{t('logout')}</p>
        </Button>
    </div>
  );
}
