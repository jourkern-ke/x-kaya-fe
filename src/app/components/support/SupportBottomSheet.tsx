"use client";
import React, { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import { useRouter } from "next/navigation";
import { bottomSheetSupportStore } from "@/app/zustand/bottomSheetSupportStore";
import { useTranslations } from "next-intl";
export default function SupportBottomSheet() {
  const router=useRouter();
  const { showModal, setShowModal } = bottomSheetSupportStore();
  const t = useTranslations("Support");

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
    <div className="relative bg-[#1a1a1a] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 mb-[62px] px-4 gap-5 flex flex-col">
      <div className="flex items-center justify-between ">
        <h3 className="text-[#FFF29C] text-base font-bold">{t("title")}</h3>
        <button
          onClick={() => setShowModal(false)}
          className="text-white"
        >
          <IoClose className="w-6 h-6" />
        </button>
      </div>

      <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-5 overflow-x-hidden"> 
        <div className="flex items-center justify-between px-2.5 py-4 bg-[#FFFFFF0F] rounded-lg" onClick={() => {
          router.push("/information-center")
          setShowModal(false)
          }}>
          <div className="flex items-center gap-2">
            <Image src="https://cdn-du.testingsystem.xyz/asset/icons/information_icon.svg" alt="info" width={20} height={20} className="" />
            <span className="text-white text-sm font-medium">{t("informationCenter")}</span>
          </div>
          <GoArrowRight className="w-5 h-5 !text-yellow-200" />
        </div>

        <div className="text-gray-400 text-sm w-full text-center">
          {t("quickConnect")}
        </div>
      </div>
    </div>
  </div>)
}