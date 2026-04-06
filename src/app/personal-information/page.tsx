"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import HeaderTitleMobile from "@/app/components/HeaderTitleMobile";
import Image from "next/image";
import Input from "../components/Input";
import WithdrawAccount from "../user-info/components/account/WithdrawAccount";
import { useUserStore } from "../zustand/userStore";
import { useRouter } from "next/navigation";
import { useAuth } from "../providers/AuthProvider";

type TabType = "personal" | "bank";

export default function PersonalInformationPage() {
  const t = useTranslations('userInfo.personalInfo');
  const [activeTab, setActiveTab] = useState<TabType>("personal");
  const { userInfo } = useUserStore();
  const router = useRouter()
  const {isLogined,isLoading}=useAuth()


  const personalFields = useMemo(() => [
    {
      label: 'userName',
      value: userInfo?.username,
      icon: "https://cdn-du.testingsystem.xyz/asset/icons/user_circle.svg"
    },
    {
      label: 'displayName',
      value: userInfo?.screenName,
      icon: "https://cdn-du.testingsystem.xyz/asset/icons/user_circle.svg"
    },
    {
      label: 'email',
      value: userInfo?.email,
      icon: "https://cdn-du.testingsystem.xyz/asset/icons/mail.svg"
    },
    {
      label: 'phoneNumber',
      value: userInfo?.phone,
      icon: "https://cdn-du.testingsystem.xyz/asset/icons/phone.svg"
    }
  ], [userInfo])


  useEffect(() => {
    if (!isLogined&&!isLoading) {
      router.push('/home')
    }
  }, [isLogined, isLoading])
  
  if(isLoading|| !isLogined) return

  return (
    <div className="min-h-screen bg-black text-white">
      <HeaderTitleMobile title={t("pageTitle")} />
      <div className="flex bg-[#151515] backdrop-blur-[18px] mt-3">
        <button
          onClick={() => setActiveTab("personal")}
          className={`flex-1 flex items-center justify-center gap-2 h-[42px]  transition-colors ${activeTab === "personal"
              ? "bg-gradient-to-b from-[#3B3B3B] to-[#2F291A] text-yellow-200 border-b border-[#FFF29C]"
              : "text-white"
            }`}
        >
          <Image src="https://cdn-du.testingsystem.xyz/asset/icons/personal_icon.svg" alt="personal" width={14} height={14} />
          <span className="text-sm font-medium">{t('title')}</span>
        </button>

        <button
          onClick={() => setActiveTab("bank")}
          className={`flex-1 flex items-center justify-center gap-2 h-[42px]  transition-colors ${activeTab === "bank"
              ? "bg-gradient-to-b from-[#3B3B3B] to-[#2F291A] text-yellow-200 border-b border-[#FFF29C]"
              : "text-white"
            }`}
        >
          <Image src="/asset/icons/bank_icon.svg" alt="bank" width={14} height={14} />
          <span className="text-sm font-medium">{t('bankAccount')}</span>
        </button>
      </div>

      <div className="p-3 flex-1 flex flex-col max-h-[calc(100vh-117px)] overflow-y-auto no-scrollbar">
        {activeTab === "personal" && (
          <div className="space-y-4 bg-[#151515] rounded-lg p-3 pt-4 backdrop-blur-[18px]">
            {personalFields.map((field, index) => (
              <div key={index} className="space-y-2">
                <label className="block text-white text-sm font-medium">{t(field.label)}</label>
                <Input
                  label={undefined}
                  placeholder={field.label}
                  value={field.value}
                  icon={<Image
                    src={field.icon}
                    alt={field.label}
                    width={16}
                    height={16}
                    className="text-yellow-100"
                  />}
                  disabled={true}
                  className="text-white"
                  showIconClose={false}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === "bank" && (
          <WithdrawAccount />
        )}
      </div>
    </div>
  );
}