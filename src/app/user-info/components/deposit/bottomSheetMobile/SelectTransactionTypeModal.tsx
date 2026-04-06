"use client";
import React, { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import { useTranslations } from "next-intl";

export default function SelectTransactionTypeModal({ showModal, setShowModal, transactionTypes, handleSelectType, modalRef }: { showModal: boolean, setShowModal: (value: boolean) => void, transactionTypes: any[], handleSelectType: (type: any) => void, modalRef?: React.RefObject<HTMLDivElement | null> }) {
  const t = useTranslations('userInfo.transactionHistory');

  useEffect(() => {
    if (showModal) {
      // Prevent scrolling on body
      document.body.style.overflow = 'hidden';
    } else {
      // Re-enable scrolling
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

    {/* Modal Content */}
    <div ref={modalRef} className="relative bg-[#1a1a1a] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 pb-8 px-4 gap-5 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between ">
        <h3 className="text-[#FFF29C] text-base font-bold text-uppercase">{t("filters.selectTransactionType")}</h3>
        <button
          onClick={() => setShowModal(false)}
          className="text-white"
        >
          <IoClose className="w-6 h-6" />
        </button>
      </div>

      <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-2">

        {transactionTypes.map((type) => (
          <div
            key={type.name}
            onClick={() => {
              handleSelectType(type.value);
            }}
            className="px-4 py-3 cursor-pointer hover:bg-gray-800"
          >
            <div className="flex items-center gap-3">
              <p className="text-white text-sm font-bold">{type.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>)
}