'use client';

import React from 'react';
import Input from '../Input';
import Button from '../Button';
import TextGradient from '../TextGradient';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export interface FormLoginDesktopProps {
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

const FormLoginDesktop: React.FC<FormLoginDesktopProps> = ({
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
    <div className="hidden md:flex md:flex-col md:gap-2 flex-1 justify-start mt-5">
      <div className="flex flex-col items-center mb-6">
        <Image
          src="/asset/images/login_ind_ver.png"
          width={259}
          height={56}
          priority
          alt="login"
          className="w-[88px] md:w-[120px] mb-1"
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
              className="text-yellow-100"
            />
          }
          validate={validateUsername}
          autoFocus={false}
          // Prevent browser auto-fill
          autoComplete="new-password"
          id="login-username"
          name="login-username"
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
          id="login-password"
          name="login-password"
        />
        <div className="flex justify-center mb-2 underline underline-offset-3 text-yellow-200">
          <TextGradient
            onClick={() => {
              handleForgetPassword();
            }}
            className="text-[13px] cursor-pointer">
            {t('forgetPassword')}
          </TextGradient>
        </div>
        <Button
          type="submit"
          className="w-full mt-2 flex !justify-center"
          variant="solid-blue"

          disabled={isButtonDisabled}
          loading={loading}>
          {t('login')}
        </Button>
      </form>
      <div className="flex flex-row items-center gap-1 w-full mt-6">
        <span className="text-neutral-500 text-[13px]">
          {t('dontHaveAccount')}
        </span>
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="flex justify-center text-[13px] text-yellow-200 font-semibold underline underline-offset-3 cursor-pointer">
          <TextGradient className="text-[13px]">
            {t('registerNow')}
          </TextGradient>
        </button>
      </div>
    </div>
  );
};

export default FormLoginDesktop;
