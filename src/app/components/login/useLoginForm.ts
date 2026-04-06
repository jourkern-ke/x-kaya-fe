'use client';

import { useState } from 'react';
import { REGEX_PASSWORD, REGEX_USERNAME } from '@/app/utils/regex';
import { useTranslations } from 'next-intl';

export interface UseLoginFormParams {
  onSubmit?: (username: string, password: string) => Promise<void>;
}

export interface UseLoginFormResult {
  username: string;
  setUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  formError?: string;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  validateUsername: (v: string) => string | undefined;
  validatePassword: (v: string) => string | undefined;
  isButtonDisabled: boolean;
}

export function useLoginForm(params: UseLoginFormParams = {}): UseLoginFormResult {
  const { onSubmit } = params;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | undefined>(undefined);

  const t = useTranslations('loginModal');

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

  // Check for validation errors
  const hasUsernameError = username.length > 0 && !!validateUsername(username);
  const hasPasswordError = password.length > 0 && !!validatePassword(password);
  const hasValidationErrors = hasUsernameError || hasPasswordError;
  const isFormIncomplete = password.trim().length === 0 || username.trim().length === 0;
  const isButtonDisabled = isFormIncomplete || hasValidationErrors;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(undefined);
    
    const usernameError = validateUsername(username);
    if (usernameError) {
      setFormError(usernameError);
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setFormError(passwordError);
      return;
    }
    
    if (onSubmit) {
      try {
        await onSubmit(username, password);
      } catch (error) {
        setFormError(t('errors.loginFailed'));
      }
    }
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    formError,
    handleSubmit,
    validateUsername,
    validatePassword,
    isButtonDisabled,
  };
}


