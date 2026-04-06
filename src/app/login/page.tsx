'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../providers/AuthProvider';
import FormLogin from '../components/login/FormLogin';
import { useTranslations } from 'next-intl';
import { toastCustom } from '../components/toast/custom';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, isLogined } = useAuth();
  const t = useTranslations('loginModal');
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/home';

  useEffect(() => {
    if (isLogined) {
      router.replace(redirectUrl);
    }
  }, [isLogined, router, redirectUrl]);

  const handleSwitchToRegister = useCallback(() => {
    router.push(`/register${redirectUrl !== '/home' ? `?redirect=${encodeURIComponent(redirectUrl)}` : ''}`);
  }, [router, redirectUrl]);

  if (isLogined) return null;

  return (
    <div
      className="flex-1 flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/asset/images/bg_login.png')" }}
    >
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-[480px] mx-4 border-[#0095E6] border"
      style={{
        background:
          'radial-gradient(95% 78% at 50% -6%, rgba(184, 228, 244, 1) 0%, rgba(184, 228, 244, 0.78) 42%, #fff 68%, rgba(184, 228, 244, 0) 92%), linear-gradient(180deg, #f1f3f5 0%, #eceff2 100%)',
      }}
      >
        <FormLogin
          onSubmit={async (username, password) => {
            setLoading(true);
            setError('');
            try {
              await login({ username, password });
              router.replace(redirectUrl);
            } catch (err: any) {
              const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                t('errors.loginFailedModal');
              toastCustom.error(errorMessage);
            } finally {
              setLoading(false);
            }
          }}
          loading={loading}
          error={error}
          onSwitchToRegister={handleSwitchToRegister}
        />
      </div>
    </div>
  );
}
