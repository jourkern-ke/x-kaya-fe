import React, { useMemo, useState } from "react";
import Image from "next/image";
import Button from "@/app/components/Button";
import Input from "@/app/components/Input";
import { useTranslations } from "next-intl";
import { useUserStore } from "@/app/zustand/userStore";


export default function WithdrawAccount() {
  const t = useTranslations('userInfo.withdrawAccount');
  const { userInfo } = useUserStore();

  const bankFields = useMemo(() => [
    {
      label: 'withdrawalBank',
      value: userInfo?.userBank?.bankName,
      icon: "/asset/icons/bank_icon1.svg"
    },
    {
      label: 'withdrawalAccountNumber',
      value: userInfo?.userBank?.accountNumber,
      icon: "/asset/icons/withdrawal_acc.svg"
    },
    {
      label: 'accountName',
      value: userInfo?.userBank?.accountHolderName,
      icon: "/asset/icons/user_circle.svg"
    }
  ], [userInfo])

  const handleRequestToUpdate = () => {
    if (typeof window === 'undefined') return;
    window.open(
      'https://direct.lc.chat/19528155/',
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div className="grid grid-cols-1 gap-8 overflow-y-auto">
      <div className="space-y-6 col-span-1 md:col-span-3 bg-[#151515] rounded-lg p-3 pt-4 backdrop-blur-[18px] md:bg-[#fff] md:p-4 md:backdrop-blur-none">
        <form onSubmit={() => { }} className="space-y-4 bg-[#fff] rounded-lg">
          {bankFields.map((field, index) =>
            <div key={index} className="flex items-start gap-2">
              <label className="w-[170px] flex-shrink-0 text-[#5E5E5E] text-sm font-normal pt-2.5 flex items-center gap-2">
                {field.icon && <Image src={field.icon} alt={field.label} width={16} height={16} />}
                {t(field.label)}
              </label>
              <div className="flex-1">
                <Input
                  value={field.value}
                  className="text-white"
                  showIconClose={false}
                  disabled={true}
                />
              </div>
            </div>)}
          <div className="bg-[#FBFBFB] rounded-lg p-4 mt-6 border border-[#F2F2F2]">
            <div className="flex items-center gap-3 text-[#4A4A4A] ">
              <Image src="/asset/icons/shield.svg" alt="shield" width={20} height={20} className="" />
              <p className=" text-sm">
                {t('confidentialityMessage')}
              </p>
            </div>
          </div>
        </form>
        <div className="space-y-4 col-span-1 md:col-span-2 bg-[#FBFBFB] rounded-lg h-fit px-4 py-6 md:mb-0 mb-12 border border-[#F2F2F2]">
        <div className="flex items-center gap-2">
          <Image src="/asset/icons/infor.svg" alt="info" width={20} height={20}/>
          <h3 className="text-[#4A4A4A] font-semibold text-lg">
            {t('whyLinkBankTitle')}
          </h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Image src="/asset/icons/list.svg" alt="list" width={5} height={7} className="mt-2" />
            <p className="text-[#808080] text-[12px] leading-relaxed">
              {t('whyLinkBankReason1')}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <Image src="/asset/icons/list.svg" alt="list" width={5} height={7} className="mt-2" />
            <p className="text-[#808080] text-[12px] leading-relaxed">
              {t('whyLinkBankReason2')}
            </p>
          </div>

          <div className="flex items-start gap-3">
            <Image src="/asset/icons/list.svg" alt="list" width={5} height={7} className="mt-2" />
            <p className="text-[#808080] text-[12px] leading-relaxed">
              {t('whyLinkBankReason3')}
            </p>
          </div>
        </div>
      </div>
      </div>
     
      
      <div className="md:hidden block w-full fixed bottom-0 left-0 p-3 bg-black">
        <Button
          type="button"
          variant="solid-blue"
          className="!w-full"
          onClick={handleRequestToUpdate}
        >
          {t('requestToUpdate')}
        </Button>
      </div>
      <div className="md:flex hidden !w-fit justify-center mx-auto mb-2">
          <Button
            type="button"
            variant="solid-blue"
            className="!w-full"
            onClick={handleRequestToUpdate}
          >
            {t('requestToUpdate')}
          </Button>
        </div>
    </div>
  );
}