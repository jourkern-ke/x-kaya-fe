"use client";
import React from "react";
import Modal from "./Modal";
import Button from "../Button";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useWarningDepositModalStore } from "@/app/zustand/warningDepositModalStore";
import Image from "next/image";

export default function WarningDepositModal() {
  const router = useRouter();
  const t = useTranslations('warningDepositModal');
  const {
    showModal,
    setShowModal,
    onConfirm,
    setOnConfirm,
    onCancel,
    setOnCancel,
    isWarningClear,
  } = useWarningDepositModalStore();

  const handleClose = () => {
    if (!isWarningClear) {
      router.push('/home');
    }
    onCancel?.();
    setShowModal(false);
    setOnConfirm(null);
    setOnCancel(null);
  };

  const handleContinue = () => {
    if (onConfirm) {
      console.log("handleContinue")
      onConfirm();
      setOnConfirm(null);
    }
    setOnCancel(null);
    setShowModal(false);

  };

  return (
    <Modal
      className="md:!min-w-[531px] md:!max-w-[531px] !min-w-full max-w-screen p-6 pl-6 pr-8 b shadow-none !rounded-sm h-fit bg-[#171717] md:bg-[color:var(--background-dialog)]"
      isMobileFullScreen={false}
      handleOpen={setShowModal}
      open={showModal}
      showCloseButton={true}
      closeOnOutsideClick={false}
      handleClose={handleClose}
      modalTitle={null}
      onEscapeKeyDown={(e) => e.preventDefault()}
    >
      <div className="flex flex-col w-full items-center text-xs text-white leading-5 text-center">
        {isWarningClear ? <Image src="/asset/warning/warning_deposit.webp" alt="warning_deposit" width={307} height={23} className="h-[23px] w-auto mb-2" /> :
          <Image src="/asset/warning/warning_deposit_bonus_100.webp" alt="warning_deposit" width={307} height={23} className="h-[23px] w-auto mb-2" />}

        {isWarningClear ?
          <>
            <p>{t('message1')}</p>
            <p>{t('message2')}</p>
            <p>{t('message3')}</p>
          </> :
          <p>{t('pendingDepositMessage')}</p>}

        <div className="grid grid-cols-2 gap-4 mt-5 w-full">
          <div className="flex-1 ">
            <Button
              type="button"
              className="flex !w-full !justify-center "
              variant="outline"
              onClick={handleClose}
            >
              {t('cancelButton')}
            </Button>
          </div>
          <Button
            type="button"
            className="flex !flex-1 !w-full !justify-center"
            variant="primary"
            onClick={handleContinue}
          >
            {t('okButton')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}