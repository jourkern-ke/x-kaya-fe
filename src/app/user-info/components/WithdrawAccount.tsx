import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Button from '@/app/components/Button';
import Input, { formatNumberWithCommas } from '@/app/components/Input';
import { useTranslations } from 'next-intl';
import { cn } from '@/app/utils/utils';
import { useAuth } from '@/app/providers/AuthProvider';
import useWithdraw from '@/app/hooks/useWithdraw';
import ConfirmPasswordWithdrawModal from '@/app/components/dialog/ConfirmPasswordWithdrawModal';
import { useConfirmPasswordWithdrawModalStore } from '@/app/zustand/ConfirmPasswordWithdrawModalStore';
import { toastCustom } from '@/app/components/toast/custom';
import WarningWithdrawModal from '@/app/components/dialog/WarningWithdrawModal';

export const methodsWithdraw = [
  {
    key: 'bank',
    label: 'title',
    icon: '/asset/icons/bank_icon1.svg',
  },
];

export default function WithdrawAccount() {
  const t = useTranslations('userInfo.withdrawAccount');
  const { show, setShow, showWarning, setShowWarning } =
    useConfirmPasswordWithdrawModalStore();
  const { userInfo, getBalance } = useAuth();
  const { withdrawBankMethods, createWithdraw, loading } = useWithdraw();
  const [amount, setAmount] = useState('');
  const [amountError, setAmountError] = useState('');

  const normalizeAmountValue = (value: string): string =>
    value.replace(/[^\d]/g, '');

  const toNumericAmount = (value: string): number =>
    Number(normalizeAmountValue(value) || '0');

  // Validation function for amount
  const validateAmount = (amount: string): string => {
    const numericAmount = toNumericAmount(amount);
    const normalizedAmount = normalizeAmountValue(amount);
    const min = Number(userInfo?.userBank?.minWithdrawalAmount ?? 0);
    const max = Number(userInfo?.userBank?.maxWithdrawalAmount ?? 0);

    if (normalizedAmount && !isNaN(numericAmount)) {
      if (
        !userInfo?.userBalance?.balance ||
        numericAmount > userInfo.userBalance.balance
      ) {
        return t('validation.insufficientBalance');
      }

      if (numericAmount < min || numericAmount > max) {
        return t('validation.minimumWithdraw', {
          min: formatNumberWithCommas(String(min)),
          max: formatNumberWithCommas(String(max)),
        });
      }
    } else if (!normalizedAmount) {
      return t('validation.minimumWithdraw', {
        min: formatNumberWithCommas(String(min)),
        max: formatNumberWithCommas(String(max)),
      });
    }
    return '';
  };

  const quickAmounts = [
    t('quickAmounts.50k'),
    t('quickAmounts.100k'),
    t('quickAmounts.200k'),
    t('quickAmounts.300k'),
    t('quickAmounts.400k'),
    t('quickAmounts.500k'),
  ];

  const handleQuickAmountClick = (quickAmount: string) => {
    const cleanAmount = normalizeAmountValue(quickAmount);
    setAmount(cleanAmount);

    const error = validateAmount(cleanAmount);
    setAmountError(error);
  };

  const formatAmount = (value: string) => {
    const numericValue = value.replace(/\D/g, '');
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handleSubmit = async () => {
    const amountValidationError = validateAmount(amount);
    if (amountValidationError) {
      setAmountError(amountValidationError);
      toastCustom.error(amountValidationError);
      return;
    }

    if (
      userInfo?.userBalance?.turnover &&
      userInfo?.userBalance?.turnover > 0
    ) {
      setShowWarning(true);
      return;
    }

    const withdrawData = {
      paymentID: withdrawBankMethods?.[0]?.paymentMethodID,
      originalAmount: toNumericAmount(amount),
    };
    try {
      await createWithdraw(withdrawData);
      setAmount('');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const isMockAuth = process.env.NEXT_PUBLIC_MOCK_AUTH === 'true';

  useEffect(() => {
    if (!isMockAuth) {
      setShow(true);
    }
    setShowWarning(false);
    if (!isMockAuth) {
      getBalance();
    }
  }, []);

  return (
    <>
      <div className="md:flex-none flex-1 flex flex-col w-full gap-4">
        <div className="md:flex justify-center hidden bg-[#fff] p-1 rounded-lg">
          <Button
            variant={'transparent'}
            style={{
              background:
                'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
            }}
            className="flex items-center !justify-center gap-2 !w-full rounded-[6px] cursor-default !text-[#0095E6] !border !border-solid !border-[#0095E6]"
            >
            <Image
              src={methodsWithdraw[0].icon}
              alt={methodsWithdraw[0].label}
              width={20}
              height={20}
            />
            <span className="text-[#0095E6] font-semibold text-lg ml-1">
              {t(methodsWithdraw[0].label)}
            </span>
          </Button>
        </div>

        <div className=" rounded-lg space-y-6 md:m-0 m-3 p-3 md:p-4 pt-5 bg-[#fff]">
          <div className="space-y-2">
            <label className="block text-[#5E5E5E] text-sm font-bold">
              {t('selectDestination')}
            </label>
            <div className="bg-white rounded-lg p-3 border border-[#EBEBEB]">
              <div className="flex items-center gap-3">
                {userInfo?.userBank?.bankImageUrl &&
                userInfo.userBank.bankImageUrl.trim() ? (
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <Image
                      src={userInfo.userBank.bankImageUrl}
                      alt={userInfo.userBank.bankName || ''}
                      width={24}
                      height={24}
                    />
                  </div>
                ) : null}
                <div className="flex-1">
                  <p className="text-[#0095E6] text-xs font-medium">
                    {userInfo?.userBank?.accountHolderName}
                  </p>
                  <p className="text-[#5E5E5E] text-sm">
                    {userInfo?.userBank?.bankCode +
                      '-' +
                      userInfo?.userBank?.accountNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Amount Section */}
          <div className="space-y-2">
            <label className="block text-[#5E5E5E] text-sm font-bold">
              {t('amount')}
            </label>
            <Input
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                const error = validateAmount(e.target.value);
                setAmountError(error);
              }}
              placeholder={t('minWithdraw')}
              className="text-[#5E5E5E]"
              variant="border"
              showIconClose={false}
              icon={null}
              formatNumber={true}
              numericOnly={true}
            />
            {/* Amount validation error */}
            {amountError && (
              <div className="text-red-500 text-xs mt-1">{amountError}</div>
            )}

            {/* Quick Amount Buttons */}
            <div className="md:grid hidden grid-cols-6 gap-1 mt-3">
              {quickAmounts.map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => handleQuickAmountClick(quickAmount)}
                  style={
                    toNumericAmount(amount) === toNumericAmount(quickAmount)
                      ? {
                          background:
                            'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                        }
                      : undefined
                  }
                  className={cn(
                    'cursor-pointer hover:bg-[#B8E4F4] border border-[#EBEBEB] text-[#5E5E5E] px-1 xl:px-3 py-2 rounded-sm text-sm transition-colors',
                    toNumericAmount(amount) === toNumericAmount(quickAmount)
                      ? 'text-[#0095E6] border !border-solid !border-[#0095E6]'
                      : 'bg-white',
                  )}>
                  {quickAmount}
                </button>
              ))}
            </div>
            <div className="grid md:hidden grid-cols-4 gap-1 mt-3">
              {quickAmounts.slice(0, 4).map((quickAmount) => (
                <button
                  key={quickAmount}
                  onClick={() => handleQuickAmountClick(quickAmount)}
                  className={cn(
                    ' hover:bg-yellow-200/20 text-white text-sm py-2 px-3 cursor-pointer rounded-lg transition-colors border-t-[1px] border-t-[#FFFFFF33] border-r-[1px] border-r-[#FFFFFF11] border-b-0',
                    toNumericAmount(amount) === toNumericAmount(quickAmount)
                      ? 'bg-yellow-200/20'
                      : 'bg-black-850'
                  )}>
                  {quickAmount}
                </button>
              ))}
            </div>
          </div>

          {/* Withdraw Button */}
        
        </div>
        <Button
            variant="solid-blue"
            loading={loading}
            disabled={!amount || toNumericAmount(amount) <= 0 || !!amountError}
            onClick={() => {
              handleSubmit();
            }}
            className=" text-white mx-auto font-semibold px-5 md:block hidden">
            {t('withdraw')}
          </Button>
      </div>
      <Button
        loading={loading}
        disabled={!amount || toNumericAmount(amount) <= 0 || !!amountError}
        onClick={() => {
          handleSubmit();
        }}
        variant="primary"
        className="  text-black font-semibold px-5 block md:hidden m-3 mb-6 !justify-center">
        {t('withdraw')}
      </Button>
      <ConfirmPasswordWithdrawModal />
      <WarningWithdrawModal />
    </>
  );
}
