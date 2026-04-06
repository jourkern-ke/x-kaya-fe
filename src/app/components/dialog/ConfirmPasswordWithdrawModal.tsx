'use client';
import React, { useState } from 'react';
import Modal from './Modal';
import { useConfirmPasswordWithdrawModalStore } from '@/app/zustand/ConfirmPasswordWithdrawModalStore';
import Input from '../Input';
import Image from 'next/image';
import { REGEX_PASSWORD } from '@/app/utils/regex';
import Button from '../Button';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import useWithdraw from '@/app/hooks/useWithdraw';
import { useIsMobile } from '../login/useIsMobile';

export default function ConfirmPasswordWithdrawModal() {
  const t = useTranslations('confirmPasswordWithdrawModal');
  const router = useRouter();
  const searchParams = useSearchParams();
  const isMobile = useIsMobile();
  const { show, setShow } = useConfirmPasswordWithdrawModalStore();
  const [password, setPassword] = useState('');

  const { error, setError, checkPassword, loading } = useWithdraw();

  const validatePassword = (v: string): string | undefined => {
    if (!v || !REGEX_PASSWORD.test(v)) return t('passwordPlaceholder');
    return undefined;
  };

  const handleClose = () => {
    const backUrl = searchParams.get('back');
    if (backUrl) {
      try {
        const decodedBackUrl = decodeURIComponent(backUrl);
        const currentOrigin = window.location.origin;

        if (
          decodedBackUrl.startsWith('/') ||
          decodedBackUrl.startsWith(currentOrigin)
        ) {
          if (decodedBackUrl.startsWith('/')) {
            router.push(decodedBackUrl);
          } else {
            const url = new URL(decodedBackUrl);
            router.push(url.pathname + url.search);
          }
        } else {
          router.push(isMobile ? '/account' : '/user-info?tab=account');
        }
      } catch (error) {
        router.push(isMobile ? '/account' : '/user-info?tab=account');
      }
    } else {
      router.push(isMobile ? '/account' : '/user-info?tab=account');
    }
  };

  const hasPasswordError = password.length > 0 && !!validatePassword(password);
  const isFormIncomplete = password.trim().length === 0;
  const isButtonDisabled = isFormIncomplete || hasPasswordError;

  return (
    <Modal
      className="md:!min-w-[460px] !min-w-full max-w-screen p-6 pt-8 pr-10 b shadow-none !rounded-sm h-fit bg-[#171717] md:bg-[color:var(--background-dialog)]"
      isMobileFullScreen={false}
      handleOpen={setShow}
      open={show}
      showCloseButton={true}
      closeOnOutsideClick={false}
      handleClose={handleClose}
      modalTitle={null}
      onEscapeKeyDown={(e) => e.preventDefault()}>
      <div className="flex flex-col w-full items-center">
        <p className="text-xs text-white mb-4">{t('description')}</p>
        <div className="w-full flex flex-col items-start gap-2">
          <p className="text-xs text-white">{t('passwordLabel')}</p>
          <Input
            label={undefined}
            placeholder={t('passwordPlaceholder')}
            variant="border"
            type="password"
            value={password}
            onChange={(e) => {
              setError('');
              setPassword(e.target.value);
            }}
            className="!h-[40px]"
            icon={
              <Image
                src="https://cdn-du.testingsystem.xyz/asset/icons/lock.svg"
                alt="user_circle"
                width={16}
                height={16}
                className="text-yellow-100"
              />
            }
            validate={validatePassword}
            autoComplete="new-password"
            id="confirm-withdraw-password"
            name="confirm-withdraw-password"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                checkPassword(password);
              }
            }}
          />
          {error && <p className="text-red-500 text-xs">{error}</p>}
        </div>
        <Button
          type="submit"
          className="w-full flex !justify-center mt-8"
          variant="primary"
          disabled={isButtonDisabled || loading}
          loading={loading}
          onClick={() => {
            checkPassword(password);
          }}>
          {t('withdrawButton')}
        </Button>
      </div>
    </Modal>
  );
}
