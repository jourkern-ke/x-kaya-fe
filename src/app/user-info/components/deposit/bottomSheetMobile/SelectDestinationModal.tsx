"use client";
import React, { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import { useTranslations } from "next-intl";
import Image from "next/image";

type DestinationAccount = {
  accountId: string;
  accountName?: string;
  accountNumber?: string;
  bankInfo?: {
    bankName?: string;
    bankStatus?: number;
    bankImageUrl?: string;
    paymentMethodCode?: 'bank' | 'ewallet';
  };
};

export default function SelectDestinationModal({ showModal, setShowModal, destinationAccounts, handleSelectDestination, modalRef }: { showModal: boolean, setShowModal: (value: boolean) => void, destinationAccounts: DestinationAccount[], handleSelectDestination: (account: any) => void, modalRef?: React.RefObject<HTMLDivElement | null> }) {
  const t = useTranslations('userInfo.deposit');

  const formatDestinationAccount = (account: DestinationAccount) => {
    const bankName = account?.bankInfo?.bankName || '-';
    const accountNumber = account?.accountNumber || '-';
    const accountName = account?.accountName || '-';
    return `${bankName} - ${accountNumber} - ${accountName}`;
  };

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

  if (!showModal) return null
  return (<div className="fixed inset-0 z-200 flex items-end justify-center md:hidden">
    <div
      className="absolute inset-0 bg-black/70"
      onClick={() => setShowModal(false)}
    />

    <div ref={modalRef} className="relative bg-[#fff] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl animate-slide-up py-5 pb-8 gap-5 flex flex-col">
      <div className="flex items-center justify-between ">
        <h3 className="text-[#00A6FF] text-base px-4 font-bold">{t("selectDestinationAccount")}</h3>
        <button
          onClick={() => setShowModal(false)}
          className="text-white"
        >
          <IoClose className="w-6 h-6" />
        </button>
      </div>

      <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-2 ">
        {destinationAccounts.map((account) => (
          <div
            key={account.accountId}
            onClick={() => {
              if (account?.bankInfo?.bankStatus === 3) return;
              handleSelectDestination(account);
            }}
            className={`px-4 py-3 border-b border-[#EBEBEB] hover:bg-gray-800 ${
              account?.bankInfo?.bankStatus === 3
                ? 'cursor-not-allowed opacity-50'
                : 'cursor-pointer'
            }`}
          >
            <div className="flex items-center gap-3">
              {account?.bankInfo?.bankImageUrl ? (
                <div className="w-8 h-8 bg-white rounded-full overflow-hidden flex items-center justify-center shrink-0" style={{ boxShadow: '0 4px 6px -1px rgba(0, 166, 255, 0.3), 0 2px 4px -2px rgba(0, 166, 255, 0.2)' }}>
                  <Image
                    src={account.bankInfo.bankImageUrl}
                    alt={account?.bankInfo?.bankName || ''}
                    width={24}
                    height={24}
                  />
                </div>
              ) : null}
              <div className="flex-1">
                <div className="text-black text-sm break-all">
                  {formatDestinationAccount(account)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>)
}
