'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Input from '../Input';
import { createPortal } from 'react-dom';
import Button from '../Button';
import {
  REGEX_PASSWORD,
  REGEX_EMAIL,
  REGEX_USERNAME,
  REGEX_PHONE,
} from '@/app/utils/regex';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import TextGradient from '../TextGradient';
import { cn } from '@/app/utils/utils';
import useGetBanks from '@/app/hooks/useGetBanks';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

interface FormRegisterProps {
  onSwitchToLogin?: () => void;
  onSubmit: (
    username: string,
    password: string,
    confirmPassword: string,
    email: string,
    phone: string,
    bankId: string,
    accountNumber: string,
    accountHolderName: string
  ) => Promise<void>;
  loading?: boolean;
  error?: string;
  blockRegisterSubmit?: boolean;
  onUsernameEdit?: () => void;
}

const FormRegister: React.FC<FormRegisterProps> = ({
  onSwitchToLogin,
  onSubmit,
  loading,
  error,
  blockRegisterSubmit = false,
  onUsernameEdit,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState<string | undefined>(undefined);
  const { banks, loading: loadingBank } = useGetBanks();
  const eWalletRef = useRef<HTMLDivElement>(null);
  const [showEWalletDropdown, setShowEWalletDropdown] = useState(false);
  const [bankSelected, setBankSelected] = useState('');
  const [accountName, setAccountName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const t = useTranslations('loginModal');
  const t2 = useTranslations('addbankaccount');

  const selectedEWallet = useMemo(
    () => banks?.find((b) => b.id === bankSelected),
    [banks, bankSelected]
  );

  // Validation functions
  const validateUsername = (v: string): string | undefined => {
    return !v || !REGEX_USERNAME.test(v)
      ? t('validation.invalidUsername')
      : undefined;
  };

  const validatePassword = (v: string): string | undefined => {
    return !v || !REGEX_PASSWORD.test(v)
      ? t('validation.invalidPassword')
      : undefined;
  };

  const validateConfirmPassword = (v: string): string | undefined => {
    return !v || v !== password
      ? t('validation.confirmPasswordMismatch')
      : undefined;
  };

  const validateEmail = (v: string): string | undefined => {
    return !v || !REGEX_EMAIL.test(v)
      ? t('validation.invalidEmailFormat')
      : undefined;
  };

  const validatePhone = (v: string): string | undefined => {
    return !v || !REGEX_PHONE.test(v)
      ? t('validation.invalidPhone')
      : undefined;
  };

  const validateAccountName = (v: string): string | undefined => {
    return !v.trim() ? t2('validation.required') : undefined;
  };

  const validateAccountNumber = (v: string): string | undefined => {
    return !v.trim() ? t2('validation.required') : undefined;
  };

  const validateBank = (v: string): string | undefined => {
    return !v.trim() ? t2('validation.required') : undefined;
  };

  // Check for validation errors
  const hasUsernameError = username.length > 0 && !!validateUsername(username);
  const hasPasswordError = password.length > 0 && !!validatePassword(password);
  const hasConfirmPasswordError =
    confirmPassword.length > 0 && !!validateConfirmPassword(confirmPassword);
  const hasEmailError = email.length > 0 && !!validateEmail(email);
  const hasPhoneError = phone.length > 0 && !!validatePhone(phone);
  const hasAccountNumberError =
    accountNumber.length > 0 && !!validateAccountNumber(phone);
  const hasAccountNameError =
    accountName.length > 0 && !!validateAccountName(phone);
  const hasBankError = bankSelected.length > 0 && !!validateBank(bankSelected);

  const hasValidationErrors =
    hasUsernameError ||
    hasPasswordError ||
    hasConfirmPasswordError ||
    hasEmailError ||
    hasPhoneError ||
    hasAccountNumberError ||
    hasAccountNameError ||
    hasBankError;

  const isFormIncomplete =
    username.trim().length === 0 ||
    password.trim().length === 0 ||
    confirmPassword.trim().length === 0 ||
    email.trim().length === 0 ||
    phone.trim().length === 0 ||
    accountName.trim().length === 0 ||
    accountNumber.trim().length === 0 ||
    bankSelected.trim().length === 0;

  const isButtonDisabled = isFormIncomplete || hasValidationErrors;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(undefined);

    if (blockRegisterSubmit) return;

    if (onSubmit) {
      await onSubmit(
        username,
        password,
        confirmPassword,
        email,
        phone,
        bankSelected,
        accountNumber,
        accountName
      );
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        eWalletRef.current &&
        !eWalletRef.current.contains(event.target as Node)
      ) {
        setShowEWalletDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const footer = (className: string) => (
    <div className={cn('flex flex-col md:mt-2', className)}>
      <Button
        onClick={handleSubmit}
        className="w-full mt-2 !h-[36px] flex !justify-center"
        variant="solid-blue"
        disabled={isButtonDisabled || blockRegisterSubmit}
        loading={loading}>
        {t('register')}
      </Button>
      <div className="flex flex-row items-center justify-center w-full mt-6 gap-2">
        <span className="text-neutral-500 text-base">
          {t('alreadyHaveAccount')}
        </span>
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="flex justify-center font-semibold text-[#0095E6] underline underline-offset-3 cursor-pointer">
          <TextGradient className="text-[13px]" variant="solid-blue">{t('loginNow')}</TextGradient>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="flex flex-col items-center mb-4">
        <Image
          src="/asset/images/register_ind_ver.png"
          alt="register"
          width={435}
          height={56}
          priority
          className="w-[88px] md:w-[120px]"
        />
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 flex-1 overflow-y-scroll no-scrollbar">
        <Input
          placeholder={t('username')}
          variant="border"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            onUsernameEdit?.();
          }}
          onBlur={() => setUsername(username.toLocaleLowerCase())}
          icon={
            <Image
              src="/asset/icons/user_circle.svg"
              alt="user_circle"
              width={16}
              height={16}
              className="text-yellow-100"
            />
          }
          validate={validateUsername}
          className=" rounded-lg"
          autoFocus={false}
          id="register-username"
          name="register-username"
        />
        <Input
          placeholder={t('password')}
          type="password"
          variant="border"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={
            <Image
              src="/asset/icons/lock.svg"
              alt="user_circle"
              width={16}
              height={16}
              className="text-yellow-100"
            />
          }
          validate={validatePassword}
          className="rounded-lg"
          id="register-password"
          name="register-password"
        />
        <Input
          id="register-confirm-password"
          name="register-confirm-password"
          placeholder={t('retypePassword')}
          type="password"
          variant="border"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          icon={
            <Image
              src="/asset/icons/lock.svg"
              alt="lock"
              width={16}
              height={16}
              className="text-yellow-100"
            />
          }
          validate={validateConfirmPassword}
          className="rounded-lg"
        />
        <Input
          placeholder={t('email')}
          value={email}
          variant="border"
          onChange={(e) => setEmail(e.target.value)}
          icon={
            <Image
              src="/asset/icons/mail.svg"
              alt="mail"
              width={16}
              height={16}
              className="text-yellow-100"
            />
          }
          validate={validateEmail}
          className="rounded-lg"
        />
        <Input
          placeholder={t('phone')}
          value={phone}
          variant="border"
          onChange={(e) => setPhone(e.target.value)}
          icon={
            <Image
              src="/asset/icons/phone.svg"
              alt="phone"
              width={16}
              height={16}
              className="text-yellow-100"
            />
          }
          validate={validatePhone}
          className="rounded-lg"
        />

        {/* <div className="relative" ref={eWalletRef}>
          <div
            onClick={() => {
              setShowEWalletDropdown(!showEWalletDropdown);
              validateBank(bankSelected);
            }}
            className={cn(
              'w-full bg-black-850 border rounded-lg px-3 h-10 text-sm text-white cursor-pointer flex items-center justify-between',
              'border-[#464646]'
            )}>
            {selectedEWallet ? (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center">
                  <Image
                    src={selectedEWallet.imageUrl}
                    alt={selectedEWallet.name}
                    width={24}
                    height={24}
                  />
                </div>
                <span className="text-white text-base">
                  {selectedEWallet.name}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Image
                  src="https://cdn-du.testingsystem.xyz/asset/icons/bank.svg"
                  alt="user_circle"
                  width={16}
                  height={16}
                  className="text-yellow-100"
                />
                <span className={cn('text-gray-400 text-base')}>
                  {t2('selectBankName')}
                </span>
              </div>
            )}
            {showEWalletDropdown ? (
              <FaChevronUp className="text-[#FFF29C]" />
            ) : (
              <FaChevronDown className="text-[#FFF29C]" />
            )}
          </div>

          {showEWalletDropdown && (
            <div
              className={cn(
                'register-bank-scrollbar absolute top-full left-0 right-0 bg-black-850 border border-yellow-500/20 rounded-lg mt-0.5 z-9999 h-[111px] overflow-y-auto'
              )}>
              {loadingBank ? (
                <div className="p-4 flex items-center">
                  <AiOutlineLoading3Quarters className="animate-spin" />
                </div>
              ) : (
                banks.map((bank) => (
                  <div
                    key={bank.id}
                    onClick={() => {
                      setBankSelected(bank.id);
                      setShowEWalletDropdown(false);
                    }}
                    className={`px-4 py-2.5 cursor-pointer hover:bg-[#363635] duration-200 ${
                      bank.id === bankSelected ? 'bg-[#363635]' : ''
                    }`}>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-6 h-6  rounded-full flex items-center justify-center">
                        <Image
                          src={bank?.imageUrl}
                          alt={bank.name}
                          width={24}
                          height={24}
                        />
                      </div>
                      <span className="text-white">{bank.name}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div> */}

        {/* <Input
          placeholder={t2('enteryourname')}
          value={accountName}
          onChange={(e) => {
            let value = e.target.value;
            value = value.replace(/[^a-zA-Z\s]/g, '');
            value = value.replace(/\s{2,}/g, ' ');
            value = value.replace('.', '');
            const titleCase = value
              .toLowerCase()
              .split(' ')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
            setAccountName(titleCase);
          }}
          className="text-sm !py-2"
          variant="border"
          showIconClose={false}
          validate={validateAccountName}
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

        <Input
          placeholder={t2('enteryouraccountnumber')}
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value.trim())}
          numericOnly={true}
          className="text-sm !py-2"
          variant="border"
          showIconClose={false}
          validate={validateAccountNumber}
          icon={
            <Image
              src="https://cdn-du.testingsystem.xyz/asset/icons/bank.svg"
              alt="user_circle"
              width={16}
              height={16}
              className="text-yellow-100"
            />
          }
        /> */}

        {(formError || error) && (
          <div className="text-red-500 text-xs mt-1">{formError || error}</div>
        )}
        {footer('flex md:hidden')}
      </form>
      {footer('hidden md:flex')}
      <style jsx>{`
        .register-bank-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #e2ab39 #101217;
        }
        .register-bank-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .register-bank-scrollbar::-webkit-scrollbar-track {
          background: #101217;
          border-radius: 999px;
        }
        .register-bank-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ffd36b, #d7961c);
          border-radius: 999px;
          border: 1px solid rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </>
  );
};

export default FormRegister;
