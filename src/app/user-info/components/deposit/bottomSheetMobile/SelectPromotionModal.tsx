"use client";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { useTranslations } from "next-intl";
import { cn } from "@/app/utils/utils";

interface Promotion {
  promotionId: string;
  title: string;
  startTime?: string;
  endTime?: string;
  metadata: {
    isAutoApply?: boolean;
  };
  isHide: boolean;
}

export default function SelectPromotionModal({
  showModal,
  setShowModal,
  promotions,
  promotionSelected,
  onSelectPromotion,
  modalRef,
}: {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  promotions: Promotion[];
  promotionSelected: string;
  onSelectPromotion: (promotion: Promotion) => void;
  modalRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const t = useTranslations("userInfo.deposit");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showModal]);

  if (!showModal || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-200 flex items-end justify-center md:hidden">
      <div
        className="absolute inset-0 bg-black/70 z-10"
        onClick={() => setShowModal(false)}
      />

      <div
        ref={modalRef}
        className="relative z-50 bg-[#fff] border-t-[1px] border-[#EBEBEB] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 pb-8 px-4 gap-5 flex flex-col"
      >
        <div className="flex items-center justify-between ">
          <h3 className="text-[#00A6FF] text-base font-bold">
            {t("promotion")}
          </h3>
          <button onClick={() => setShowModal(false)} className="text-white">
            <IoClose className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-2">
          {promotions.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-400">
              {t("noPromotion")}
            </div>
          ) : (
            promotions.map((promotion) => {
              const isAutoApply = promotion.metadata?.isAutoApply !== false;
              const isSelected = promotion.promotionId === promotionSelected;
              return (
                <div
                  key={promotion.promotionId}
                  onClick={() => {
                    if (!isAutoApply) return;
                    onSelectPromotion(promotion);
                  }}
                  className={cn(
                    "px-4 py-3",
                    isAutoApply
                      ? "cursor-pointer hover:bg-gray-800"
                      : "cursor-not-allowed opacity-50",
                    isSelected && "bg-gray-800"
                  )}
                >
                  <div className="text-white text-sm">{promotion.title}</div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  , document.body);
}
