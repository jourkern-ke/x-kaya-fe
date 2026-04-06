"use client";
import React, { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { bottomSheetLanguageStore } from "../zustand/bottomSheetLanguageStore";
import { LANGS, useLanguageStore } from "../zustand/languageStore";

export default function CountryLanguageBottomModal() {
  const t = useTranslations('Account');
  const { showModal, setShowModal } = bottomSheetLanguageStore()
  const { currentLang, setCurrentLang } = useLanguageStore();

  const [mounted, setMounted] = useState(false);
  const router = useRouter();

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

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (code: string) => {
    setCurrentLang(code, () => {
      router.refresh();
    });
    setShowModal(false);

  };

  const selected = LANGS.find(l => l.code === currentLang) || LANGS[0];

  if (!mounted) {
    return null;
  }

  if (!showModal) return null
  return (<div className="fixed inset-0 z-200 flex items-end justify-center md:hidden">
    <div
      className="absolute inset-0 bg-black/70"
      onClick={() => setShowModal(false)}
    />

    <div className="absolute bottom bg-[#fff] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 mb-[62px] px-4 gap-5 flex flex-col">
      <div className="flex items-center justify-between ">
        <h3 className="text-black text-base font-bold">{t("menu.selectLanguage")}</h3>
        <button
          onClick={() => setShowModal(false)}
          className="text-black"
        >
          <IoClose className="w-6 h-6" />
        </button>
      </div>

      <div className="overflow-y-auto max-h-[calc(70vh-80px)] space-y-3">
        {LANGS.map((lang) => (
          <button
            key={lang.code}
            className={`flex items-center w-full px-4 py-3 bg-[#F2F2F2] rounded-lg gap-1 text-black ${lang.code === currentLang ? 'bg-[#F2F2F2]' : ' '}`}
            onClick={() => handleChange(lang.code)}
          >
            <Image src={lang.flag} alt={selected.label} width={32} height={32} className="rounded-full" />
            <span className="text-sm font-normal">{lang.label}</span>
          </button>))}
      </div>
    </div>
  </div>)
}