"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import Button from "../Button";
import Input from "../Input";
import { useAddBankAccountModalStore } from "@/app/zustand/addBankAccountModalStore";
import Modal from "./Modal";
import Image from "next/image";
import { cn } from "@/app/utils/utils";
import { useTranslations } from "next-intl";
import useAddBankAccount from "@/app/hooks/useAddBankAccount";
import useGetBanks from "@/app/hooks/useGetBanks";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useRouter } from "next/navigation";
import { useIsMobile } from "../login/useIsMobile";
import { useAuth } from "@/app/providers/AuthProvider";


export default function AddBankAccountModal() {
  const {getUserInfo}=useAuth()
  const { addBankAccount, loading: submitting } = useAddBankAccount();
  const { banks, loading } = useGetBanks();
  const router = useRouter();
  const isMobile = useIsMobile();

  const eWalletRef = useRef<HTMLDivElement>(null);
  const [showEWalletDropdown, setShowEWalletDropdown] = useState(false);
  const [step, setStep] = useState(1);
  const t = useTranslations('addbankaccount');

  const { show, setShow } = useAddBankAccountModalStore();
  const [form, setForm] = useState({
    bank: "",
    name: "",
    number: "",
  });

  const validateAccountName = (v: string): string | undefined => {
    return !v.trim() ? t("validation.required") : undefined;
  };

  const validateAccountNumber = (v: string): string | undefined => {
    return !v.trim() ? t("validation.required") : undefined;
  };

  const hasBankError = !form.bank || form.bank === ""; 
  const hasNameError = form.name.length > 0 && !!validateAccountName(form.name);
  const hasNumberError = form.number.length > 0 && !!validateAccountNumber(form.number);

  const hasValidationErrors = hasBankError || hasNameError || hasNumberError;
  const isFormIncomplete = !form.bank.trim() || !form.name.trim() || !form.number.trim();
  const isContinueButtonDisabled = isFormIncomplete || hasValidationErrors;
  const bankOptions = Array.isArray(banks) ? banks : [];

  const selectedEWallet = useMemo(
    () => bankOptions.find(bank => bank.id === form.bank),
    [bankOptions, form.bank]
  )

  const handleContinue = () => {
    if (!isContinueButtonDisabled) {
      setStep(2);
    }
  };

  const handleConfirm = async () => {
    try {
      await addBankAccount({
        bankId: form.bank,
        accountNumber: form.number,
        AccountHolderName: form.name.trim(),
      });

      setShow(false);
      router.push(isMobile ? "/deposit" : "/user-info?tab=deposit&method=bank");
      setForm({
        bank: "",
        name: "",
        number: "",
      });

      setStep(1);
    } catch (error) {
      getUserInfo()
      setForm({
        bank: "",
        name: "",
        number: "",
      });
      setShow(false);
      console.error('Failed to add bank account:', error);
    }
  };

  const handleGoBack = () => {
    setStep(1);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (eWalletRef.current && !eWalletRef.current.contains(event.target as Node)) {
        setShowEWalletDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (show) {
      setStep(1);
    }
  }, [show]);


  const renderFormStep = () => (
    <div className="w-full py-6 px-10 gap-3 flex flex-col flex-1 h-[500px]">
      <div className="flex justify-center mb-2 gap-8 flex-col items-center">
        <Image
          src="/asset/images/logo.svg"
          alt="logo"
          width={60}
          height={40}
          className="object-contain w-[120px] h-[67px]"
        />
        <div className="flex flex-col justify-center items-center gap-1">
          <Image
            src="/asset/images/add_bank_account.png"
            alt="logo"
            width={917}
            height={56}
            className="w-full h-auto"
          />
          <p className="text-white text-center text-xs px-5 pt-1.5">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <form className="space-y-4 flex flex-1 flex-col overflow-y-scroll no-scrollbar">
        <div>
          <label className="block text-white text-xs mb-1">{t('bankName')}</label>
          <div className="relative" ref={eWalletRef}>
            <div
              onClick={() => setShowEWalletDropdown(!showEWalletDropdown)}
              className={cn(
                "w-full bg-black-850 border rounded-lg px-3 h-10 text-sm text-white cursor-pointer flex items-center justify-between",
                "border-[#464646]"
              )}
            >
              {selectedEWallet ? (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6  rounded-full flex items-center justify-center">
                    <Image src={selectedEWallet.imageUrl} alt={selectedEWallet.name} width={24} height={24} />
                  </div>
                  <span className="text-white">{selectedEWallet.name}</span>
                </div>
              ) : (
                <span className={cn("text-gray-400")}>{t('selectBankName')}</span>
              )}
              {showEWalletDropdown ? <FaChevronUp className="text-[#FFF29C]" /> : <FaChevronDown className="text-[#FFF29C]" />}
            </div>

            {showEWalletDropdown && (
              <div className="absolute top-full left-0 right-0 bg-black-850 border border-yellow-500/20 rounded-lg mt-1 z-10 max-h-[140px] overflow-y-auto no-scrollbar">
                {loading ? (
                  <div className="p-4 flex items-center">
                    <AiOutlineLoading3Quarters className="animate-spin" />
                  </div>
                ) : bankOptions.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-gray-400">{t('emptyBankList')}</div>
                ) : (
                  bankOptions.map((bank) => (
                    <div
                      key={bank.id}
                      onClick={() => {
                        setForm(f => ({ ...f, bank: bank.id || "" }));
                        setShowEWalletDropdown(false);
                      }}
                      className={`px-4 py-3 cursor-pointer hover:bg-black-850 ${bank.id === form.bank ? "bg-black-850" : ""
                        }`}
                    >
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-6 h-6  rounded-full flex items-center justify-center">
                          <Image src={bank?.imageUrl} alt={bank.name} width={24} height={24} />
                        </div>
                        <span className="text-white">{bank.name}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-white text-xs mb-1">{t('bankOwnerName')}</label>
          <Input
            placeholder={t('enteryourname')}
            value={form.name}
            onChange={e => {
              let value = e.target.value;
              value = value.replace(/\s{2,}/g, ' ');
              value = value.replace('.', '');
              const titleCase = value
                .toLowerCase()
                .split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
              setForm(f => ({ ...f, name: titleCase }));
            }}
            className="text-sm !py-2"
            variant="border"
            showIconClose={false}
            icon={
              <Image
                src="https://cdn-du.testingsystem.xyz/asset/icons/user_circle.svg"
                alt="user_circle"
                width={16}
                height={16}
                className="text-yellow-100"
              />
            }
          />
        </div>

        <div>
          <label className="block text-white text-xs mb-1">{t('bankAccountNumber')}</label>
          <Input
            placeholder={t('enteryouraccountnumber')}
            value={form.number}
            onChange={e => setForm(f => ({ ...f, number: e.target.value.trim() }))}
            className="text-sm !py-2"
            variant="border"
            showIconClose={false}
            icon={
              <Image
                src="https://cdn-du.testingsystem.xyz/asset/icons/bank.svg"
                alt="user_circle"
                width={16}
                height={16}
                className="text-yellow-100"
              />
            }
          />
        </div>
      </form>
      <Button
        type="button"
        variant="primary"
        className="w-full text-black text-lg font-semibold rounded-lg !justify-center"
        onClick={handleContinue}
        disabled={isContinueButtonDisabled}
      >
        {t('continue')}
      </Button>
    </div>
  );

  const renderConfirmationStep = () => (
    <div className="w-full py-6 px-10 gap-6 flex flex-col flex-1 h-[530px]">
      <div className="flex justify-center">
        <Image
          src="/asset/images/logo.svg"
          alt="logo"
          width={60}
          height={40}
          className="object-contain w-[120px] h-[67px]"
        />
      </div>

      <div className="text-center flex flex-col items-center gap-1">
        <Image
          src="/asset/images/confirm_bank_account.png"
          alt="logo"
          width={1121}
          height={56}
          className="w-full h-auto"
        />
        <p className="text-white text-xs pt-1.5">
          {t('confirmTitle')}
          <br />
          {t('confirmSubtitle')}
        </p>
      </div>

      <div className="space-y-4 flex-1 flex overflow-y-scroll flex-col no-scrollbar ">
        <div>
          <label className="block text-white text-xs mb-2">{t('bankName')}</label>
          <div className="bg-black-850  rounded-lg px-3 py-2 flex items-center gap-3">
            <div className="w-6 h-6  rounded-full flex items-center justify-center">
              <Image src={selectedEWallet?.imageUrl ?? ""} alt={selectedEWallet?.name ?? ""} width={24} height={24} />
            </div>
            <span className="text-white">{selectedEWallet?.name}</span>
          </div>
        </div>

        <div>
          <label className="block text-white text-xs mb-2">{t('bankOwnerName')}</label>
          <div className="bg-black-850  rounded-lg px-3 py-2 flex items-center gap-3">
            <Image
              src="https://cdn-du.testingsystem.xyz/asset/icons/user_circle.svg"
              alt="user"
              width={20}
              height={20}
              className="text-yellow-400"
            />
            <span className="text-white">{form.name}</span>
          </div>
        </div>

        <div>
          <label className="block text-white text-xs mb-2">{t('bankAccountNumber')}</label>
          <div className="bg-black-850  rounded-lg px-3 py-2 flex items-center gap-3">
            <Image
              src="https://cdn-du.testingsystem.xyz/asset/icons/bank.svg"
              alt="bank"
              width={20}
              height={20}
              className="text-yellow-400"
            />
            <span className="text-white">{form.number}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="flex flex-1 ">
          <Button
            type="button"
            variant="outline-third"
            className="!w-full text-white border-yellow-400 !h-[36px] !justify-center 0"
            onClick={handleGoBack}
          >
            {t('goBack')}
          </Button>
        </div>
        <div className="flex flex-1 ">

          <Button
            type="button"
            variant="primary"
            className="flex-1 !h-[36px] !justify-center"
            onClick={handleConfirm}
            disabled={submitting}
          >
            {submitting ? t('submitting') || 'Submitting...' : t('confirm')}
          </Button>
        </div>
      </div>
    </div>
  );



  return (
    <Modal className={cn("md:max-w-[460px] md:w-full w-screen p-0 b shadow-none  h-full  bg-[#171717] md:bg-[color:var(--background-dialog)]", step === 1 ? "md:h-[500px]" : "md:h-[530px]")}
      isMobileFullScreen={false}
      handleOpen={setShow}
      open={show}
      showCloseButton={false}
      closeOnOutsideClick={false}
      modalTitle={null}>
      {step === 1 ? renderFormStep() : renderConfirmationStep()}
    </Modal>
  );
}