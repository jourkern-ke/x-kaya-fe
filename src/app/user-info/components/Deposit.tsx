import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Button from '@/app/components/Button';
import BankContent from './deposit/BankContent';
import QRCodeContent from './deposit/QRCodeContent';
import EWalletContent from './deposit/EWalletContent';
import WalletContent from './deposit/WalletContent';
import { useTranslations } from 'next-intl';
import {
  PaymentMethod,
  useMethodDepositSelectedStore,
} from '@/app/zustand/methodDepositSelectedStore';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import WarningDepositModal from '@/app/components/dialog/WarningDepositModal';
import { useIsMobile } from '@/app/components/login/useIsMobile';

interface TabProps {
  methodSelected: PaymentMethod;
  setActiveMethod: (method: PaymentMethod) => void;
}

export const methodsDeposit = [
  {
    key: 'bank',
    label: 'bankAndEwallet',
    icon: '/asset/icons/bank_icon1.svg',
  },
  {
    key: 'qrcode',
    label: 'qrisDeposit',
    icon: '/asset/icons/qrcode_icon.svg',
  },
];

function PaymentMethodTabs({ methodSelected, setActiveMethod }: TabProps) {
  const t = useTranslations('userInfo.deposit');

  return (
    <div className="flex flex-col">
      <div className="md:flex gap-2 mb-4 w-full hidden bg-[#fff] p-1 rounded-lg">
        {methodsDeposit.map((method) => (
          <Button
            key={method.key}
            onClick={() => setActiveMethod(method.key as PaymentMethod)}
            variant={'transparent'}
            style={
              methodSelected === method.key
                ? {
                    background:
                      'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                  }
                : undefined
            }
            className={`flex !w-1/2 items-center px-3 py-2 rounded-[6px] transition-colors !justify-center hover:bg-[#B8E4F4] hover:text-[#0D0D0D] ${
              methodSelected === method.key ? '!text-[#0095E6] !border !border-solid !border-[#0095E6]' : ''
            }`}>
            <Image
              src={method.icon}
              alt={method.label}
              width={16}
              height={16}
            />
            <span className={`font-medium text-[#5E5E5E] ml-2 ${methodSelected === method.key ? 'text-[#0095E6]' : ''}`}>{t(method.label)}</span>
          </Button>
        ))}
      </div>
      <div className="flex gap-2 mb-0 w-full p-1 md:hidden bg-[#fff]">
        {methodsDeposit.map((method) => (
          <button
            key={method.key}
            onClick={() => setActiveMethod(method.key as PaymentMethod)}
            className={`flex-1 flex items-center justify-center gap-2 h-[42px] rounded-lg transition-colors ${
              methodSelected === method.key
                ? 'text-[#0095E6] border border-[#0095E6]'
                : 'text-[#5E5E5E] border border-[#EBEBEB]'
            }`}
            style={
              methodSelected === method.key
                ? {
                    background:
                      'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                  }
                : undefined
            }>
            <Image
              src={method.icon}
              alt={method.label}
              width={14}
              height={14}
            />
            <span className={`text-sm font-medium ${methodSelected === method.key ? 'text-[#0095E6]' : ''}`}>{t(method.label)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Deposit() {
  const { methodSelected, setMethodSelected } = useMethodDepositSelectedStore();
  const [showQRInfo, setShowQRInfo] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  useEffect(() => {
    const methodParam = searchParams.get('method');
    if (methodParam === 'qrcode' || methodParam === 'bank') {
      setMethodSelected(methodParam as PaymentMethod);
      return;
    }

    // Backward compatibility: old links/state using ewallet now map to bank tab
    if (methodParam === 'ewallet' || methodSelected === 'ewallet') {
      setMethodSelected('bank');
    }
  }, [searchParams, setMethodSelected]);

  const setActiveMethod = (method: PaymentMethod) => {
    setMethodSelected(method);

    const params = new URLSearchParams(searchParams.toString());
    params.set('method', method);
    router.push(`${pathname}?${params.toString()}`);
  };

  const routeHistory = () => {
    if (isMobile) {
      router.push(`/transaction-history`);
    } else {
      const params = new URLSearchParams(searchParams.toString());
      params.set('tab', 'transaction');
      router.push(`/user-info?${params.toString()}`);
    }
  };

  useEffect(() => {
    if (methodSelected !== 'qrcode' && methodSelected !== 'ewallet') {
      setShowQRInfo(false);
    }
  }, [methodSelected]);

  const renderContent = () => {
    switch (methodSelected) {
      case 'bank':
        return <BankContent routeHistory={routeHistory} />;
      case 'qrcode':
        return <QRCodeContent routeHistory={routeHistory} />;
      case 'ewallet':
        return <BankContent routeHistory={routeHistory} />;
      case 'wallet':
        return <WalletContent routeHistory={routeHistory} />;
      default:
        return <BankContent routeHistory={routeHistory} />;
    }
  };

  return (
    <>
      <PaymentMethodTabs
        methodSelected={methodSelected}
        setActiveMethod={setActiveMethod}
      />
      {renderContent()}
      <WarningDepositModal />
    </>
  );
}

