'use client';

import React from 'react';
import Input from '../Input';
import Button from '../Button';
import TextGradient from '../TextGradient';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export interface FormLoginMobileProps {
  username: string;
  setUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  formError?: string;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  validateUsername: (v: string) => string | undefined;
  validatePassword: (v: string) => string | undefined;
  loading?: boolean;
  error?: string;
  onSwitchToRegister?: () => void;
  isButtonDisabled?: boolean;
  handleForgetPassword: () => void;
}

const FormLoginMobile: React.FC<FormLoginMobileProps> = ({
  username,
  setUsername,
  password,
  setPassword,
  formError,
  onSubmit,
  validateUsername,
  validatePassword,
  loading,
  error,
  onSwitchToRegister,
  isButtonDisabled = false,
  handleForgetPassword,
}) => {
  const t = useTranslations('loginModal');

  return (
    <div className="md:hidden gap-2 flex flex-col flex-1 justify-start mt-4">
      <div className="flex flex-col items-center mb-5">
        <Image
          src="/asset/images/login_ind_ver.png"
          alt="login"
          width={259}
          height={56}
          priority
          className="w-[88px] mb-1"
        />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Input
          label={undefined}
          variant="border"
          placeholder={t('username')}
          value={username}
          onChange={(e) => setUsername(e.target.value.toLowerCase())}
          icon={
            <Image
              src="/asset/icons/user_circle.svg"
              alt="user_circle"
              width={16}
              height={16}
              className="text-[#0095E6]"
            />
          }
          validate={validateUsername}
          autoFocus={false}
          // Prevent browser auto-fill
          autoComplete="new-password"
          id="login-username-mobile"
          name="login-username-mobile"
        />
        <Input
          label={undefined}
          placeholder={t('password')}
          variant="border"
          type="password"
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
          // Prevent browser auto-fill
          autoComplete="new-password"
          id="login-password-mobile"
          name="login-password-mobile"
        />
        {(formError || error) && (
          <div className="text-red-500 text-xs mt-1">{formError || error}</div>
        )}
        <div className="flex justify-center mb-3 underline underline-offset-3 text-[#0095E6]">
          <TextGradient
            variant="solid-blue"
            onClick={() => {
              handleForgetPassword();
            }}
            className="text-[13px] cursor-pointer">
            {t('forgetPassword')}
          </TextGradient>
        </div>
        <Button
          type="submit"
          variant="solid-blue"
          className="w-full my-3 flex !justify-center"
          disabled={isButtonDisabled}
          loading={loading}>
          {t('login')}
        </Button>
      </form>
      <div className="flex flex-row items-center gap-2 w-full justify-center mt-auto">
        <span className="text-neutral-500 text-xs">{t('dontHaveAccount')}</span>
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="flex justify-center text-[13px] text-[#0095E6] font-semibold underline underline-offset-3 cursor-pointer">
          <TextGradient className="text-[13px]" variant="solid-blue">
            {t('registerNow')}
          </TextGradient>
        </button>
      </div>
    </div>
  );
};

export default FormLoginMobile;
