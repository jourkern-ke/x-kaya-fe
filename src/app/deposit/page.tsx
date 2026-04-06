"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import HeaderTitleMobile from "@/app/components/HeaderTitleMobile";
import Deposit from "../user-info/components/Deposit";
import { useAuth } from "../providers/AuthProvider";
import { useRouter } from "next/navigation";


export default function DepositPage() {
  const t = useTranslations('userInfo.deposit');
  const { isLogined,isLoading } = useAuth()
  const router = useRouter();
  
  useEffect(() => {
    if (!isLogined&&!isLoading) {
      router.push('/login')
    }
  }, [isLogined, isLoading])

  if(isLoading|| !isLogined) return

  return (
    <div className="max-h-screen bg-[#fff] text-black flex flex-col">
      <HeaderTitleMobile title={t("titleHeader")} backUrl="/account" />
      <div className="flex w-full flex-col overflow-y-auto">
        <Deposit />
      </div>
    </div>
  );
}