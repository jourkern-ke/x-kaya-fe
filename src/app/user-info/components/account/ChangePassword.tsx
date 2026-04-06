import React, { useEffect, useState } from 'react';
import Button from '@/app/components/Button';
import Input from '@/app/components/Input';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useIsMobile } from '@/app/components/login/useIsMobile';
import { REGEX_PASSWORD, REGEX_WITHDRAWAL_PASSWORD } from '@/app/utils/regex';
import useChangeLoginPassword from '@/app/hooks/useChangeLoginPassword';
import useChangeWithdrawPassword from '@/app/hooks/useChangeWithdrawPassword';

type PasswordType = 'login' | 'withdrawal';

interface ChangePasswordProps {
  formData: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  };
  onInputChange: (field: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  clearFormPassword: () => void;
}

function PasswordTypeTabs({
  activeType,
  setActiveType,
}: {
  activeType: PasswordType;
  setActiveType: (type: PasswordType) => void;
}) {
  const t = useTranslations('userInfo.changePassword');
  const isMobile = useIsMobile();

  return (
    <div className="w-full md:bg-transparent bg-[#151515] rounded-t-lg p-3 pt-4 pb-0 backdrop-blur-[18px] md:m-0 md:p-0 md:pt-0">
      <div className="flex md:gap-2 md:mb-6  md:w-fit md:bg-transparent bg-[#060606] p-1 md:p-0 rounded-lg ">
        <Button
          onClick={() => setActiveType('login')}
          className={`md:w-[180px] md:flex-none flex-1 md:text-sm text-xs py-2 rounded-lg flex items-center !justify-center transition-colors bg-black ${
            activeType !== 'login'
              ? 'bg-black text-white'
              : 'md:bg-gray-800 text-yellow-200 font-bold'
          }`}
          variant="transparent"
          style={{
            background:
              activeType === 'login' && isMobile
                ? 'linear-gradient(270deg, #2F291A70 -5%, #2A2416 50%, #2F291A70 105%)'
                : '',
          }}>
          {t('loginPassword')}
        </Button>
        <Button
          onClick={() => setActiveType('withdrawal')}
          className={`md:w-[180px] md:flex-none flex-1 md:text-sm text-xs py-2 flex items-center !justify-center rounded-lg transition-colors bg-black ${
            activeType !== 'withdrawal'
              ? 'bg-black text-white'
              : 'bg-gray-800 text-yellow-200 font-bold'
          }`}
          variant="transparent"
          style={{
            background:
              activeType === 'withdrawal' && isMobile
                ? 'linear-gradient(270deg, #2F291A70 -5%, #2A2416 50%, #2F291A70 105%)'
                : '',
          }}>
          {t('withdrawalPassword')}
        </Button>
      </div>
    </div>
  );
}

export default function ChangePassword({
  formData,
  onInputChange,
  onSubmit,
  clearFormPassword,
}: ChangePasswordProps) {
  const t = useTranslations('userInfo.changePassword');
  const tLogin = useTranslations('loginModal');
  const tAddBank = useTranslations('addbankaccount');

  const { changePassword, loading } = useChangeLoginPassword();
  const { changeWithdrawPassword, loading: loadingWithdrawPassword } =
    useChangeWithdrawPassword();
  const [activeType, setActiveType] = useState<PasswordType>('login');

  const handleSubmit = async () => {
    console.log('Password change submitted:', formData);
    try {
      if (activeType === 'login') {
        await changePassword({
          oldPassword: formData.currentPassword,
          NewPassword: formData.newPassword,
          RetypePassword: formData.confirmPassword,
        });
      } else {
        await changeWithdrawPassword({
          OldWithdrawPassword: formData.currentPassword,
          WithdrawPassword: formData.newPassword,
          ReTypeWithdrawPassword: formData.confirmPassword,
        });
      }

      clearFormPassword();
    } catch (error: any) {
      console.error('Error:', error.message);
      return;
    }
  };

  const validateLoginPassword = (v: string): string | undefined => {
    return !v
      ? tLogin('required')
      : !REGEX_PASSWORD.test(v)
      ? tLogin('validation.invalidPassword')
      : undefined;
  };

  const validateConfirmLoginPassword = (v: string): string | undefined => {
    if (!formData.newPassword) return undefined;

    return !v
      ? tLogin('required')
      : v !== formData.newPassword
      ? tLogin('validation.confirmPasswordMismatch')
      : undefined;
  };

  const validateWithdrawPassword = (v: string): string | undefined => {
    return !v
      ? tAddBank('validation.required')
      : !REGEX_WITHDRAWAL_PASSWORD.test(v)
      ? tAddBank('validation.passwordMinLength')
      : undefined;
  };

  const validateConfirmWithdrawPassword = (v: string): string | undefined => {
    if (!formData.newPassword) return undefined;

    return !v
      ? tAddBank('validation.required')
      : v !== formData.newPassword
      ? tAddBank('validation.confirmPasswordMismatch')
      : undefined;
  };

  const hasCurrentPasswordError =
    formData.currentPassword.length > 0 &&
    (activeType === 'login'
      ? !!validateLoginPassword(formData.currentPassword)
      : !!validateWithdrawPassword(formData.currentPassword));
  const hasPasswordError =
    formData.newPassword.length > 0 &&
    (activeType === 'login'
      ? !!validateLoginPassword(formData.newPassword)
      : !!validateWithdrawPassword(formData.newPassword));
  const hasConfirmPasswordError =
    formData.confirmPassword.length > 0 &&
    (activeType === 'login'
      ? !!validateConfirmLoginPassword(formData.confirmPassword)
      : !!validateConfirmWithdrawPassword(formData.confirmPassword));

  const hasValidationErrors =
    hasPasswordError || hasConfirmPasswordError || hasCurrentPasswordError;
  const isFormIncomplete =
    formData.newPassword.trim().length === 0 ||
    formData.currentPassword.trim().length === 0 ||
    formData.confirmPassword.trim().length === 0;
  const isButtonDisabled = isFormIncomplete || hasValidationErrors;

  useEffect(() => {
    onInputChange('newPassword', '');
    onInputChange('currentPassword', '');
    onInputChange('confirmPassword', '');
  }, []);

  return (
    <div className="flex flex-col h-full w-full md:p-0 p-3 ">
      <form onSubmit={handleSubmit} className="space-y-6 flex flex-1 flex-col">
        <div className="space-y-4 md:bg-[#fff] bg-[#151515] rounded-lg p-3 pt-4 md:m-0 md:p-4">
          <div className="flex items-start gap-2">
            <label className="w-[170px] flex-shrink-0 text-[#5E5E5E] text-sm font-normal flex items-center gap-2 pt-2.5">
            <Image
                    src="/asset/icons/lock.svg"
                    alt="lock"
                    width={14}
                    height={14}
                    className="text-yellow-100"
                  />
              {t('currentPassword')}
            </label>
            <div className="relative flex-1">
              <Input
                label={undefined}
                placeholder={t('currentPasswordPlacehoder')}
                value={formData.currentPassword}
                onChange={(e) =>
                  onInputChange('currentPassword', e.target.value)
                }
                type="password"
                variant="border"
                showIconClose={false}
                validate={validateLoginPassword}
              />
            </div>
          </div>

          <div className="flex items-start gap-2">
            <label className="w-[170px] flex-shrink-0 text-[#5E5E5E] text-sm font-normal flex items-center gap-2 pt-2.5">
              <Image
                    src="/asset/icons/lock.svg"
                    alt="lock"
                    width={14}
                    height={14}
                    className="text-yellow-100"
                  />
              {t('newPassword')}
            </label>
            <div className="relative flex-1">
              <Input
                label={undefined}
                placeholder={t('newPasswordPlacehoder')}
                value={formData.newPassword}
                onChange={(e) => onInputChange('newPassword', e.target.value)}
                type="password"
                variant="border"
                showIconClose={false}
                validate={validateLoginPassword}
              />
            </div>
          </div>

          <div className="flex items-start gap-2">
            <label className="w-[170px] flex-shrink-0 text-[#5E5E5E] text-sm font-normal flex items-center gap-2 pt-2.5">
              <Image
                src="/asset/icons/lock.svg"
                alt="lock"
                width={14}
                height={14}
                className="text-yellow-100"
              />
              {t('confirmPassword')}
            </label>
            <div className="relative flex-1">
              <Input
                label={undefined}
                placeholder={t('confirmPassword')}
                value={formData.confirmPassword}
                onChange={(e) =>
                  onInputChange('confirmPassword', e.target.value)
                }
                type="password"
                variant="border"
                showIconClose={false}
                validate={validateConfirmLoginPassword}
              />
            </div>
          </div>
        </div>

        <div className="pt-4 md:flex hidden justify-center">
          <Button
            onClick={handleSubmit}
            variant="solid-blue"
            loading={loading || loadingWithdrawPassword}
            disabled={isButtonDisabled}
            heightForce="!h-[36px]"
            className=" !justify-center  text-white font-semibold py-3 rounded-lg transition-colors">
            {t('changePassword')}
          </Button>
        </div>
      </form>
      <div className="py-6 pt-3 px-3 w-full md:hidden block">
        <Button
          onClick={handleSubmit}
          variant="primary"
          loading={loading || loadingWithdrawPassword}
          disabled={isButtonDisabled}
          className="!w-full !justify-center text-black font-semibold py-3 rounded-lg transition-colors">
          {t('changePassword')}
        </Button>
      </div>
    </div>
  );
}
