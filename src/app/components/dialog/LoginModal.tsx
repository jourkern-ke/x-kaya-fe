'use client';

import React, { useCallback, useState } from 'react';
import { useAuth } from '../../providers/AuthProvider';
import { useLoginModalStore } from '../../zustand/loginModalStore';
import Modal from './Modal';
import FormLogin from '../login/FormLogin';
import FormRegister from '../login/FormRegister';
import { useTranslations } from 'next-intl';
import { toastCustom } from '../toast/custom';
import Image from 'next/image';

const LoginModal: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [blockRegisterSubmit, setBlockRegisterSubmit] = useState(false);
  const { login, register } = useAuth();
  const { showLogin, setShowLogin, showRegister, setShowRegister } =
    useLoginModalStore();
  const t = useTranslations('loginModal');
  useLoginModalStore();

  const handleModalOpenChange = useCallback(
    (open: boolean) => {
      setShowLogin(open);
      if (!open) {
        // Ensure auth modal fully resets so mobile LiveChat can be shown again.
        setShowRegister(false);
      }
    },
    [setShowLogin, setShowRegister]
  );

  return (
    <Modal
      className="md:max-w-4xl md:w-full w-[calc(100vw-22px)] max-w-none left-0 top-0 translate-y-0 p-0 shadow-none md:min-h-[560px] h-[100dvh] rounded-r-[28px] md:rounded-[16px] !pt-0 overflow-hidden"
      isMobileFullScreen={true}
      handleOpen={handleModalOpenChange}
      open={showLogin}
      showCloseButton
      modalTitle={null}
      modalInModal={false}
      closeOnOutsideClick={false}
      disableAutoFocus={true}>
      <div className="flex flex-col md:flex-row rounded-r-[28px] md:rounded-2xl md:min-h-[560px] h-full animate-[loginMobileSlideIn_260ms_ease-out] md:animate-none">
        {/* Left: Image/Promo */}
        <div className="hidden md:block md:w-[57%]  relative rounded-l-2xl overflow-hidden">
          <Image
            src="https://cdn-du.testingsystem.xyz/asset/images/login-promo.png"
            alt="promo"
            fill
            className="w-full h-full object-cover min-h-[400px]"
            priority
          />
        </div>
        {/* Right: Login Form */}
        <div className="md:w-[43%] w-full md:p-8 p-4 flex flex-col justify-between min-h-[480px] relative h-[100%] md:bg-[#fff] bg-[url('/asset/images/bg_login_mobile.png')] md:bg-none bg-cover bg-center bg-no-repeat">
          <div className="flex flex-col items-center mb-6">
            <Image
              src="/asset/images/logo_kaya.png"
              alt="logo"
              priority
              width={122}
              height={73}
              className="h-[64px] object-contain"
            />
          </div>
          {showRegister ? (
            <FormRegister
              onSwitchToLogin={() => setShowRegister(false)}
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
                    username: username,
                    email: email,
                    phone: phone,
                    password: password,
                    retypePassword: confirmPassword,
                    bankId,
                    accountNumber,
                    accountHolderName,
                  };
                  await register(payload);
                  handleModalOpenChange(false);
                  // toastCustom.success("New badge has been pusblished")
                } catch (err: any) {
                  // Use the error message from the response if available
                  const errorMessage =
                    err?.response?.data?.message ||
                    err?.message ||
                    t('errors.registerFailed');
                  const usernameAlreadyExists =
                    String(err?.response?.data?.code || '').includes(
                      'username'
                    ) ||
                    /username|user name|already|exists|registered|sudah/i.test(
                      errorMessage
                    );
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
          ) : (
            <FormLogin
              onSubmit={async (username, password) => {
                setLoading(true);
                setError('');
                try {
                  await login({ username, password });
                  // toastCustom.success(t("errors.successMessage"))
                } catch (err: any) {
                  // Use the error message from the response if available
                  const errorMessage =
                    err?.response?.data?.message ||
                    err?.message ||
                    t('errors.loginFailedModal');
                  toastCustom.error(errorMessage);
                } finally {
                  handleModalOpenChange(false);
                  setLoading(false);
                }
              }}
              loading={loading}
              error={error}
              onSwitchToRegister={() => setShowRegister(true)}
            />
          )}
        </div>
      </div>
      <style jsx global>{`
        @keyframes loginMobileSlideIn {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </Modal>
  );
};

export default LoginModal;
