'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../providers/AuthProvider';
import FormRegister from '../components/login/FormRegister';
import { useTranslations } from 'next-intl';
import { toastCustom } from '../components/toast/custom';
import { useRouter, useSearchParams } from 'next/navigation';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [blockRegisterSubmit, setBlockRegisterSubmit] = useState(false);
  const { register, isLogined } = useAuth();
  const t = useTranslations('loginModal');
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/home';

  useEffect(() => {
    if (isLogined) {
      router.replace(redirectUrl);
    }
  }, [isLogined, router, redirectUrl]);

  const handleSwitchToLogin = useCallback(() => {
    router.push(`/login${redirectUrl !== '/home' ? `?redirect=${encodeURIComponent(redirectUrl)}` : ''}`);
  }, [router, redirectUrl]);

  if (isLogined) return null;

  return (
    <div
      className="flex-1 flex items-center justify-center bg-cover bg-center bg-no-repeat py-8"
      style={{ backgroundImage: "url('/asset/images/bg_login.png')" }}
    >
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-[480px] mx-4 max-h-[calc(100vh-200px)] overflow-y-auto no-scrollbar border-[#0095E6] border" 
      style={{
        background:
          'radial-gradient(95% 78% at 50% -6%, rgba(184, 228, 244, 1) 0%, rgba(184, 228, 244, 0.78) 42%, #fff 68%, rgba(184, 228, 244, 0) 92%), linear-gradient(180deg, #f1f3f5 0%, #eceff2 100%)',
      }}>
        <FormRegister
          onSwitchToLogin={handleSwitchToLogin}
          loading={loading}
          error={error}
          onSubmit={async (
            username,
            password,
            confirmPassword,
            email,
            phone,
            bankId,
            accountNumber,
            accountHolderName
          ) => {
            setLoading(true);
            setError('');
            setBlockRegisterSubmit(false);
            try {
              const payload = {
                username,
                email,
                phone,
                password,
                retypePassword: confirmPassword,
                bankId,
                accountNumber,
                accountHolderName,
              };
              await register(payload);
              router.replace(redirectUrl);
            } catch (err: any) {
              const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                t('errors.registerFailed');
              const usernameAlreadyExists =
                String(err?.response?.data?.code || '').includes('username') ||
                /username|user name|already|exists|registered|sudah/i.test(errorMessage);
              if (usernameAlreadyExists) {
                setBlockRegisterSubmit(true);
              }
              setError(errorMessage);
              toastCustom.error(errorMessage);
            } finally {
              setLoading(false);
            }
          }}
          blockRegisterSubmit={blockRegisterSubmit}
          onUsernameEdit={() => {
            setBlockRegisterSubmit(false);
            if (error) setError('');
          }}
        />
      </div>
    </div>
  );
}
