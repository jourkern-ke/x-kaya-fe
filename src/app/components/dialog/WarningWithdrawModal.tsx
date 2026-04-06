"use client";
import React from "react";
import Modal from "./Modal";
import { useConfirmPasswordWithdrawModalStore } from "@/app/zustand/ConfirmPasswordWithdrawModalStore";
import Button from "../Button";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useIsMobile } from "../login/useIsMobile";
import { useAuth } from "@/app/providers/AuthProvider";
import { formatNumber } from "@/app/utils/format";

export default function WarningWithdrawModal() {
  const router = useRouter();
  const isMobile = useIsMobile();
  const { showWarning, setShowWarning } = useConfirmPasswordWithdrawModalStore();
  const t = useTranslations('warningWithdrawModal');
  const { userInfo } = useAuth()

  const handleClose = () => {
    router.push('/home');
    setShowWarning(false)
  };

  return (
    <Modal 
      className="md:!min-w-[346px] md:!max-w-[346px] !min-w-full max-w-screen p-6 pt-8 pr-10 b shadow-none !rounded-sm h-fit bg-[#171717] md:bg-[color:var(--background-dialog)]"
      isMobileFullScreen={false}
      handleOpen={setShowWarning}
      open={showWarning}
      showCloseButton={true}
      closeOnOutsideClick={false}
      handleClose={handleClose}
      modalTitle={null}
      onEscapeKeyDown={(e) => e.preventDefault()}
    >
      <div className="flex flex-col w-full items-center ">
        <p className="text-xs text-white mb-5 text-center">
        {t('message')} <span className="text-[16px] font-bold text-[#ECD06F]">IDR {formatNumber(userInfo?.userBalance?.turnover || 0) }</span> {t('message2')}
        <br />
        {t('message_more_info')}
        </p>
        
        <Button
          type="submit"
          className="w-full flex !justify-center"
          variant="primary"
          onClick={() => { handleClose(); }}
        >
          {t('okButton')}
        </Button>
      </div>
    </Modal>
  );
}