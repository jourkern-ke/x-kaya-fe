'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import HeaderTitleMobile from '@/app/components/HeaderTitleMobile';
import ChangePassword from '../user-info/components/account/ChangePassword';

export default function ChangePasswordPage() {
  const t = useTranslations('userInfo.changePassword');
  const [passwordFormData, setPasswordFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const handlePasswordInputChange = (field: string, value: string) => {
    setPasswordFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Password change submitted:', passwordFormData);
  };

  const clearFormPassword = () => {
    setPasswordFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  return (
    <div className="max-h-screen bg-[#fff] text-black flex flex-col">
      <HeaderTitleMobile title={t('pageTitle')} />
      <div className="flex w-full">
        <ChangePassword
          formData={passwordFormData}
          onInputChange={handlePasswordInputChange}
          onSubmit={handlePasswordSubmit}
          clearFormPassword={clearFormPassword}
        />
      </div>
    </div>
  );
}
