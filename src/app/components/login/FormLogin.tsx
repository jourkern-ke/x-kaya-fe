'use client';

import React from 'react';
import { useLoginForm } from './useLoginForm';
import { useIsMobile } from './useIsMobile';
import FormLoginMobile from './FormLoginMobile';
import FormLoginDesktop from './FormLoginDesktop';

interface FormLoginProps {
  onSubmit?: (username: string, password: string) => Promise<void>;
  loading?: boolean;
  error?: string;
  onSwitchToRegister?: () => void;
}

const FormLogin: React.FC<FormLoginProps> = ({ onSubmit, loading, error, onSwitchToRegister }) => {
  const isMobile = useIsMobile();
  const {
    username,
    setUsername,
    password,
    setPassword,
    formError,
    handleSubmit,
    validateUsername,
    validatePassword,
    isButtonDisabled,
  } = useLoginForm({ onSubmit });

  const handleForgetPassword = () => {
    if (typeof window === 'undefined') return;
    window.open(
      'https://direct.lc.chat/19528155/',
      '_blank',
      'noopener,noreferrer',
    );
  };

  return isMobile ? (
    <FormLoginMobile
      username={username}
      setUsername={setUsername}
      password={password}
      setPassword={setPassword}
      formError={formError}
      onSubmit={handleSubmit}
      validateUsername={validateUsername}
      validatePassword={validatePassword}
      loading={loading}
      error={error}
      onSwitchToRegister={onSwitchToRegister}
      isButtonDisabled={isButtonDisabled}
      handleForgetPassword={handleForgetPassword}

    />
  ) : (
    <FormLoginDesktop
      username={username}
      setUsername={setUsername}
      password={password}
      setPassword={setPassword}
      formError={formError}
      onSubmit={handleSubmit}
      validateUsername={validateUsername}
      validatePassword={validatePassword}
      loading={loading}
      error={error}
      onSwitchToRegister={onSwitchToRegister}
      isButtonDisabled={isButtonDisabled}
      handleForgetPassword={handleForgetPassword}
    />
  );
};

export default FormLogin; 