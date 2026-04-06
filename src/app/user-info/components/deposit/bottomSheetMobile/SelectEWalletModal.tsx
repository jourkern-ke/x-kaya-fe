'use client';
import React, { useEffect } from 'react';
import { IoClose } from 'react-icons/io5';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { DepositBank } from '@/app/services/bank/types';
import { cn } from '@/app/utils/utils';
export default function SelectEWalletModal({
  showModal,
  setShowModal,
  eWallets,
  handleSelectEWallet,
  modalRef,
  searchTerm,
  setSearchTerm,
}: {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  eWallets: DepositBank[];
  handleSelectEWallet: (account: any) => void;
  modalRef?: React.RefObject<HTMLDivElement | null>;
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}) {
  const t = useTranslations('userInfo.deposit');

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [showModal]);

  if (!showModal) return null;
  return (
    <div className="fixed inset-0 z-200 flex items-end justify-center md:hidden">
      <div
        className="absolute inset-0 bg-black/70"
        onClick={() => setShowModal(false)}
      />

      <div
        ref={modalRef}
        className="relative bg-[#1a1a1a] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 pb-8 px-4 gap-5 flex flex-col">
        <div className="flex items-center justify-between ">
          <h3 className="text-[#FFF29C] text-base font-bold text-uppercase">
            {t('selectEWallet')}
          </h3>
          <button onClick={() => setShowModal(false)} className="text-white">
            <IoClose className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-2">
          {eWallets.map((wallet) => (
            <div
              key={wallet.bankId}
              onClick={() => {
                if (wallet?.bankStatus !== 3) handleSelectEWallet(wallet);
              }}
              className={cn('p-3 cursor-pointer hover:bg-gray-800', {
                'cursor-not-allowed': wallet?.bankStatus === 3,
              })}>
              <div className="flex items-center gap-2">
                <Image
                  src={wallet.bankImageUrl}
                  alt={wallet.bankName}
                  width={32}
                  height={32}
                  className={cn('shrink-0', {
                    'grayscale-50': wallet?.bankStatus === 3,
                  })}
                />
                <div className="flex flex-col min-w-0 flex-1 gap-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn('text-white text-sm font-medium truncate', {
                        'text-white/50': wallet?.bankStatus === 3,
                      })}>
                      {wallet.bankName}
                    </span>
                    {wallet?.bankStatus === 3 && (
                      <span className="shrink-0 bg-[linear-gradient(90deg,#ECD06F_6.47%,#F7F096_100%)] px-1.5 rounded-[50px] h-5 flex items-center justify-center text-[#111111] text-[10px]">
                        {t('status.maintenance')}
                      </span>
                    )}
                  </div>
                  {(wallet?.bankAccount?.[0]?.accountNumber ||
                    wallet?.bankAccount?.[0]?.accountName) && (
                    <span
                      className={cn('text-xs truncate', {
                        'text-white/40': wallet?.bankStatus === 3,
                        'text-white/60': wallet?.bankStatus !== 3,
                      })}>
                      {[
                        wallet?.bankAccount?.[0]?.accountNumber,
                        wallet?.bankAccount?.[0]?.accountName,
                      ]
                        .filter(Boolean)
                        .join(' - ')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
