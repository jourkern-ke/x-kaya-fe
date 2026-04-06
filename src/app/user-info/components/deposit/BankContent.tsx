import React, { useState, useEffect, useRef, useMemo } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Button from '@/app/components/Button';
import Input, { formatNumberWithCommas } from '@/app/components/Input';
import { useTranslations } from 'next-intl';
import { cn } from '@/app/utils/utils';
import { formatNumber } from '@/app/utils/format';
import PromotionSelection from './PromotionSelection';
import Image from 'next/image';
import SelectDestinationModal from './bottomSheetMobile/SelectDestinationModal';
import { PiCheckLight, PiCopyLight, PiTrash } from 'react-icons/pi';
import useDeposit from '@/app/hooks/useDeposit';
import { bankAPI } from '@/app/services/bank';
import { BankAccount, DepositBank, PaymentAccount } from '@/app/services/bank/types';
import { useAuth } from '@/app/providers/AuthProvider';
import { USER_INFO_QUERY_KEY } from '@/app/providers/AuthProvider';
import { toastCustom } from '@/app/components/toast/custom';
import { useCountdownTo } from '@/app/utils/countdown';
import usePromotionPending from '../../logic/usePromotionPending';
import { useUserBalance } from '@/app/hooks/useUserBalance';
import { useQueryClient } from '@tanstack/react-query';

interface ExtendedBankAccount extends BankAccount {
  bankInfo?: {
    bankId: string;
    bankName: string;
    bankCode: string;
    bankImageUrl: string;
    bankStatus: number;
    paymentMethodID: string;
    paymentMethodCode: 'bank' | 'ewallet';
    minDepositAmount: number;
    maxDepositAmount: number;
  };
}

export default function BankContent({
  routeHistory,
}: {
  routeHistory: () => void;
}) {
  const t = useTranslations('userInfo.deposit');
  const [copyName, setCopyName] = useState(false);
  const [copyAccountNumber, setCopyAccountNumber] = useState(false);
  const [copyTransactionCode, setCopyTransactionCode] = useState(false);
  const {
    promotionsPending,
    getPromotionPending,
    setPromotionsPending,
    getPromotionWithPaymentMethod,
    promotionsWithPaymentMethod,
  } = usePromotionPending();
  const { refetch } = useUserBalance();

  const bankData = useMemo(
    () =>
      promotionsPending
        ? promotionsPending.find(
            (item: any) => item.paymentMethodCode === 'bank',
          )
        : null,
    [promotionsPending],
  );

  const [formData, setFormData] = useState({
    bankId: '',
    destinationAccount: '',
    amount: '',
    promotion: '',
    note: '',
  });

  const [amountError, setAmountError] = useState('');
  const [transferImage, setTransferImage] = useState<File | null>(null);
  const [transferPreviewUrl, setTransferPreviewUrl] = useState<string>('');
  const [transferImageError, setTransferImageError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const transferInputRef = useRef<HTMLInputElement>(null);

  const onInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field === 'amount') {
      if (formData?.bankId && formData?.destinationAccount) {
        const error = validateAmount(value);
        setAmountError(error);
      }
    }
  };

  const [formattedTime, isRunning, start, pause, reset] = useCountdownTo(
    bankData?.expiredAt || new Date(),
    () => {
      setFormData({
        bankId: '',
        destinationAccount: '',
        amount: '',
        promotion: '',
        note: '',
      });
      setPromotionsPending(
        promotionsPending.filter(
          (item: any) => item.transactionID !== bankData?.transactionID,
        ),
      );
      setStep(1);
      refetch();
    },
  );

  const {
    depositBankMethods,
    depositEWalletMethods,
    createDeposit,
    loading,
    checkBonusAndProceed,
  } = useDeposit();
  const { userInfo } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (depositBankMethods && depositBankMethods.length > 0) {
      getPromotionWithPaymentMethod(depositBankMethods[0].paymentMethodID);
    }
  }, [depositBankMethods]);

  const [step, setStep] = useState(1);

  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false);
  const [paymentAccounts, setPaymentAccounts] = useState<PaymentAccount[]>([]);

  const destinationRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const getPaymentAccounts = async () => {
      try {
        const res = await bankAPI.getPaymentAccounts({
          paymentType: 'bank,ewallet',
          direction: 1,
        });
        if (res.success && Array.isArray(res.data)) {
          setPaymentAccounts(res.data);
        }
      } catch (error) {
        console.error('Failed to load payment accounts:', error);
      }
    };

    getPaymentAccounts();
  }, []);

  const quickAmounts = [
    t('quickAmounts.50k'),
    t('quickAmounts.100k'),
    t('quickAmounts.200k'),
    t('quickAmounts.300k'),
    t('quickAmounts.400k'),
    t('quickAmounts.500k'),
  ];

  const handleQuickAmountClick = (amount: string) => {
    // Keep only digits so locale separators ("," or ".") do not break parsing.
    const cleanAmount = amount.replace(/[^\d]/g, '');
    onInputChange('amount', cleanAmount);
  };

  const selectedPromotion = useMemo(() => {
    if (!promotionsWithPaymentMethod || !formData.promotion) return null;
    return (
      promotionsWithPaymentMethod.find(
        (promo: any) => promo.promotionId === formData.promotion,
      ) || null
    );
  }, [formData.promotion, promotionsWithPaymentMethod]);

  const destinationAccounts = useMemo((): ExtendedBankAccount[] => {
    const allAccounts: ExtendedBankAccount[] = [];

    const getMethodMetaByBankId = (bankId: string) => {
      const bankMethod = depositBankMethods?.[0];
      const bankMatch = bankMethod?.bank?.find((b: DepositBank) => b.bankId === bankId);
      if (bankMethod && bankMatch) {
        return {
          paymentMethodID: bankMethod.paymentMethodID,
          paymentMethodCode: 'bank' as const,
          minDepositAmount: Number(bankMatch.minDepositAmount ?? 0),
          maxDepositAmount: Number(bankMatch.maxDepositAmount ?? 0),
          bankStatus: Number(bankMatch.bankStatus ?? 1),
        };
      }

      const ewalletMethod = depositEWalletMethods?.[0];
      const ewalletMatch = ewalletMethod?.bank?.find(
        (b: DepositBank) => b.bankId === bankId,
      );
      if (ewalletMethod && ewalletMatch) {
        return {
          paymentMethodID: ewalletMethod.paymentMethodID,
          paymentMethodCode: 'ewallet' as const,
          minDepositAmount: Number(ewalletMatch.minDepositAmount ?? 0),
          maxDepositAmount: Number(ewalletMatch.maxDepositAmount ?? 0),
          bankStatus: Number(ewalletMatch.bankStatus ?? 1),
        };
      }

      return null;
    };

    paymentAccounts.forEach((account) => {
      const methodMeta = getMethodMetaByBankId(account.bankId);
      allAccounts.push({
        accountId: account.accountId,
        accountName: account.accountName,
        accountNumber: account.accountNumber,
        bankInfo: {
          bankId: account.bankId,
          bankName: account.bankName,
          bankCode: account.bankCode,
          bankImageUrl: account.bankImageUrl,
          bankStatus: Number(
            account.bankStatus ?? methodMeta?.bankStatus ?? account.accountStatus ?? 1,
          ),
          paymentMethodID: methodMeta?.paymentMethodID || '',
          paymentMethodCode: methodMeta?.paymentMethodCode || 'bank',
          minDepositAmount: methodMeta?.minDepositAmount ?? 0,
          maxDepositAmount: methodMeta?.maxDepositAmount ?? 0,
        },
      });
    });

    return allAccounts;
  }, [depositBankMethods, depositEWalletMethods, paymentAccounts]);

  const selectedDestination = useMemo(() => {
    if (!formData.destinationAccount || destinationAccounts.length === 0) {
      return null;
    }
    return (
      destinationAccounts.find(
        (acc) => acc.accountId === formData.destinationAccount,
      ) || null
    );
  }, [formData.destinationAccount, destinationAccounts]);

  const selectedDestinationPaymentMethodId = useMemo(() => {
    if (!selectedDestination) return '';
    if (selectedDestination.bankInfo?.paymentMethodID) {
      return selectedDestination.bankInfo.paymentMethodID;
    }

    const bankMethodId = depositBankMethods?.[0]?.bank?.some(
      (b: DepositBank) => b.bankId === selectedDestination.bankInfo?.bankId,
    )
      ? depositBankMethods?.[0]?.paymentMethodID
      : '';
    if (bankMethodId) return bankMethodId;

    const ewalletMethodId = depositEWalletMethods?.[0]?.bank?.some(
      (b: DepositBank) => b.bankId === selectedDestination.bankInfo?.bankId,
    )
      ? depositEWalletMethods?.[0]?.paymentMethodID
      : '';
    return ewalletMethodId || '';
  }, [selectedDestination, depositBankMethods, depositEWalletMethods]);

  useEffect(() => {
    if (!selectedDestinationPaymentMethodId) return;

    // Destination method changed -> refresh promotions for that method only.
    onInputChange('promotion', '');
    getPromotionWithPaymentMethod(selectedDestinationPaymentMethodId);
  }, [selectedDestinationPaymentMethodId]);

  const minDepositPlaceholder = useMemo(() => {
    const selectedMin = Number(selectedDestination?.bankInfo?.minDepositAmount ?? 0);
    const promoMin = Number(
      selectedPromotion?.metadata?.minDepositAmount ?? 0
    );
    const displayMin = Math.max(selectedMin, promoMin);

    return displayMin > 0
      ? `Min dep Rp. ${formatNumberWithCommas(String(displayMin))}`
      : t('minAmountPlaceholder');
  }, [selectedDestination?.bankInfo?.minDepositAmount, selectedPromotion, t]);

  const isFormComplete = useMemo(() => {
    const hasValidAmount =
      !!formData.amount && parseFloat(formData.amount) > 0 && !amountError;

    // Chỉ cho phép deposit khi đã chọn destination hợp lệ + amount hợp lệ
    return !!(selectedDestination && hasValidAmount);
  }, [
    selectedDestination,
    formData.amount,
    amountError,
  ]);

  const validateAmount = (amount: string): string => {
    const numericAmount = parseFloat(amount);
    const min = Number(selectedDestination?.bankInfo?.minDepositAmount ?? 0);
    const max = Number(selectedDestination?.bankInfo?.maxDepositAmount ?? 0);
    const promoMin = Number(selectedPromotion?.metadata?.minDepositAmount ?? 0);

    if (amount && isNaN(numericAmount)) {
      return t('validation.minimumDeposit', {
        min: formatNumberWithCommas(String(min)),
        max: formatNumberWithCommas(String(max)),
      });
    }

    if (amount && promoMin > 0 && numericAmount < promoMin) {
      return t('validation.minimumDepositPromotion', {
        min: formatNumberWithCommas(String(promoMin)),
      });
    }

    if (amount && (numericAmount < min || numericAmount > max)) {
      return t('validation.minimumDeposit', {
        min: formatNumberWithCommas(String(min)),
        max: formatNumberWithCommas(String(max)),
      });
    }
    return '';
  };

  const getStatusTag = (status?: string) => {
    switch (status) {
      case 'online':
        return (
          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
            {t('status.online')}
          </span>
        );
      case 'offline':
        return (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
            {t('status.offline')}
          </span>
        );
      case 'maintenance':
        return (
          <Button variant="gradient" className="rounded-full !h-5">
            {t('status.maintenance')}
          </Button>
        );
      default:
        return null;
    }
  };

  const handleSelectDestination = (account: ExtendedBankAccount) => {
    onInputChange('destinationAccount', account.accountId);
    if (account.bankInfo) {
      onInputChange('bankId', account.bankInfo.bankId);
    }

    setShowDestinationDropdown(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const formatDestinationAccount = (account: ExtendedBankAccount) => {
    const bankName = account?.bankInfo?.bankName || '-';
    const accountNumber = account?.accountNumber || '-';
    const accountName = account?.accountName || '-';
    return `${bankName} - ${accountNumber} - ${accountName}`;
  };

  const handleTransferImageChange = (file?: File) => {
    if (!file) {
      setTransferImage(null);
      setTransferPreviewUrl('');
      setTransferImageError('');
      return;
    }
    const isValidType = ['image/png', 'image/jpeg'].includes(file.type);
    const isValidSize = file.size <= 4 * 1024 * 1024;
    if (!isValidType || !isValidSize) {
      setTransferImage(null);
      setTransferPreviewUrl('');
      setTransferImageError(
        !isValidType
          ? 'Only PNG, JPG, JPEG are allowed'
          : 'Max file size is 4MB'
      );
      if (transferInputRef.current) {
        transferInputRef.current.value = '';
      }
      return;
    }
    setTransferImageError('');
    const previewUrl = URL.createObjectURL(file);
    setTransferImage(file);
    setTransferPreviewUrl(previewUrl);
  };

  const handleRemoveTransferImage = () => {
    if (transferPreviewUrl) {
      URL.revokeObjectURL(transferPreviewUrl);
    }
    setTransferImage(null);
    setTransferPreviewUrl('');
    if (transferInputRef.current) {
      transferInputRef.current.value = '';
    }
  };

  useEffect(() => {
    return () => {
      if (transferPreviewUrl) {
        URL.revokeObjectURL(transferPreviewUrl);
      }
    };
  }, [transferPreviewUrl]);

  const handleDeposit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSubmitting(true);

    const proceedWithDeposit = async () => {
      try {
        const amountValidationError = validateAmount(formData.amount);
        if (amountValidationError) {
          setAmountError(amountValidationError);
          return;
        }

        if (!selectedDestination || !formData.destinationAccount || !formData.amount) {
          toastCustom.error('Please fill in all required fields');
          return;
        }

        const depositData = {
          paymentID:
            selectedDestinationPaymentMethodId ||
            depositBankMethods?.[0]?.paymentMethodID ||
            depositEWalletMethods?.[0]?.paymentMethodID ||
            '',
          originalAmount: Number(formData.amount),
          promotionID: formData.promotion || '',
          bankID: selectedDestination?.bankInfo?.bankId || formData.bankId,
          accountID: formData.destinationAccount,
          userId: userInfo?.userId || '',
        };

        const formDataPayload = new FormData();
        formDataPayload.append('paymentID', depositData.paymentID);
        formDataPayload.append('originalAmount', String(depositData.originalAmount));
        formDataPayload.append('promotionID', depositData.promotionID || '');
        if (depositData.bankID) formDataPayload.append('bankID', depositData.bankID);
        if (depositData.accountID)
          formDataPayload.append('accountID', depositData.accountID);
        if (transferImage) formDataPayload.append('proof', transferImage);

        const response = await createDeposit(formDataPayload);

        if (response.success) {
          await getPromotionPending();
          if (depositData.paymentID) {
            await getPromotionWithPaymentMethod(depositData.paymentID);
          }
          await queryClient.refetchQueries({ queryKey: USER_INFO_QUERY_KEY });
          await new Promise((resolve) => setTimeout(resolve, 1000));
          routeHistory();
        }
      } catch (error) {
        console.error('Deposit creation failed:', error);
      }
    };
    try {
      await checkBonusAndProceed(proceedWithDeposit, formData.promotion);
    } finally {
      setSubmitting(false);
    }
  };
  const isSubmitting = loading || submitting;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && modalRef.current.contains(event.target as Node)) {
        return;
      }

      if (
        destinationRef.current &&
        !destinationRef.current.contains(event.target as Node)
      ) {
        setShowDestinationDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setStep(1);
  }, [bankData]);

  if (step === 2) {
    return (
      <>
        <div className="space-y-6 flex flex-1 flex-col">
          <div className="bg-black-850 md:border border-[#F7F096] rounded-lg p-6 m-3 md:m-0">
            <div className="flex-1 space-y-4">
              <div className="flex justify-center flex-col items-center w-full bg-gradient-to-r from-stone-800/0 via-stone-700 to-stone-800/0">
                <div
                  className="w-full h-[1px]"
                  style={{
                    background:
                      'linear-gradient(270deg, rgba(134, 101, 28, 0.00) 10%, #F5B11F 50%, rgba(134, 101, 28, 0.00) 90%)',
                  }}
                />
                <span className="text-white text-2xl font-bold py-2">
                  {formatNumber(bankData?.amount || '0')} IDR
                </span>
                <div
                  className="w-full h-[1px]"
                  style={{
                    background:
                      'linear-gradient(270deg, rgba(134, 101, 28, 0.00) 10%, #F5B11F 50%, rgba(134, 101, 28, 0.00) 90%)',
                  }}
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 text-sm">
                    {t('qrCodeInfo.bank')}
                  </span>
                  <div className="flex items-center gap-2 mr-6">
                    {bankData?.bankImageUrl && bankData.bankImageUrl.trim() ? (
                      <Image
                        src={bankData.bankImageUrl}
                        alt={bankData?.bankCode || ''}
                        width={24}
                        height={24}
                        className="h-6 w-auto"
                      />
                    ) : null}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-300 text-sm">
                    {t('qrCodeInfo.destinationAccount')}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-white">
                      {bankData?.bankAccountHolder}
                    </span>
                    <button
                      onClick={() => {
                        if (copyName) return;
                        handleCopy(bankData?.bankAccountHolder || '');
                        setCopyName(true);
                      }}
                      className="text-yellow-400 hover:text-yellow-300">
                      {copyName ? (
                        <PiCheckLight className="w-4 h-4" />
                      ) : (
                        <PiCopyLight className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-300 text-sm">
                    {t('qrCodeInfo.accountNumber')}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-white">{bankData?.bankAccount}</span>
                    <button
                      onClick={() => {
                        if (copyAccountNumber) return;
                        handleCopy(bankData?.bankAccount || '0');
                        setCopyAccountNumber(true);
                      }}
                      className="text-yellow-400 hover:text-yellow-300">
                      {copyAccountNumber ? (
                        <PiCheckLight className="w-4 h-4" />
                      ) : (
                        <PiCopyLight className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-300 text-sm">
                    {t('qrCodeInfo.transactionCode')}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-white">
                      {bankData?.transactionCode}
                    </span>
                    <button
                      onClick={() => {
                        if (copyTransactionCode) return;
                        handleCopy(bankData?.transactionCode || '');
                        setCopyTransactionCode(true);
                      }}
                      className="text-yellow-400 hover:text-yellow-300">
                      {copyTransactionCode ? (
                        <PiCheckLight className="w-4 h-4" />
                      ) : (
                        <PiCopyLight className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="text-[#FF3D3F] text-base font-medium flex justify-center">
                  {formattedTime}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-4 block w-full p-3 pb-6 ">
          <Button
            onClick={() => {
              routeHistory();
            }}
            variant="primary"
            heightForce="!h-[36px]"
            className=" bg-yellow-600 hover:bg-yellow-700 text-black font-semibold py-3 rounded-lg transition-colors m-0 md:mt-6 mb-6 md:mb-0 !justify-center md:!w-[116px] w-full">
            {t('deposit')}
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="relative bg-white md:p-4 md:rounded-lg">
        <div className="flex flex-1 flex-col">
          <form className="space-y-6  md:bg-transparent bg-[#fff] backdrop-blur-[18px] md:m-0 m-3 p-3 md:p-0 md:pt-0 pt-5 rounded-lg">
          <div className="space-y-2">
            <label className="block text-[#000] text-xs font-semibold">
              {t('originalAccount')}
            </label>
            <div className="w-full bg-white border border-[#EBEBEB] rounded-lg p-3 py-[11px] text-[#5E5E5E]">
              <div className="flex items-center gap-3 justify-center">
                {userInfo?.userBank?.bankImageUrl &&
                userInfo.userBank.bankImageUrl.trim() ? (
                  <div className="w-8 h-8 bg-[#fff] rounded-full flex items-center justify-center">
                    <Image
                      src={userInfo.userBank.bankImageUrl}
                      alt={userInfo?.userBank?.bankName || ''}
                      width={24}
                      height={24}
                    />
                  </div>
                ) : null}
                <div className="text-sm">
                  {(userInfo?.userBank?.bankCode || '-') +
                    ' - ' +
                    (userInfo?.userBank?.accountHolderName || '-') +
                    ' - ' +
                    (userInfo?.userBank?.accountNumber || '-')}
                </div>
              </div>
            </div>
          </div>

          {/* Destination Account */}
          <div className="space-y-2">
            <label className="block text-[#000] text-xs font-semibold">
              {t('destinationAccount')}
            </label>
            <div className="relative" ref={destinationRef}>
              <div
                onClick={() =>
                  setShowDestinationDropdown(!showDestinationDropdown)
                }
                className={cn(
                  'w-full bg-white border rounded-lg p-3 text-black cursor-pointer flex items-center justify-between hover:border-[#0095E6]',
                  !showDestinationDropdown
                    ? 'border-[#EBEBEB]'
                    : 'border-[#0095E6]',
                )}>
                {selectedDestination ? (
                  <div className="flex items-center gap-3">
                    {selectedDestination?.bankInfo?.bankImageUrl ? (
                      <div className="w-8 h-8 bg-white overflow-hidden rounded-full flex items-center justify-center shrink-0">
                        <Image
                          src={selectedDestination.bankInfo.bankImageUrl}
                          alt={selectedDestination.bankInfo.bankName || ''}
                          width={24}
                          height={24}
                        />
                      </div>
                    ) : null}
                    <div>
                      <div className="text-black text-sm break-all">
                        {formatDestinationAccount(selectedDestination)}
                      </div>
                    </div>
                  </div>
                ) : (
                  <span className="text-gray-400">{t('select')}</span>
                )}
                {showDestinationDropdown ? (
                  <FaChevronUp className="text-[#0095E6]" />
                ) : (
                  <FaChevronDown className="text-[#0095E6]" />
                )}
              </div>

              {showDestinationDropdown && destinationAccounts.length > 0 && (
                <div className="absolute md:block hidden top-full left-0 right-0 bg-white border border-[#EBEBEB] rounded-lg mt-1 z-10 max-h-60 overflow-y-auto no-scrollbar">
                  {destinationAccounts.map((account) => (
                    <div
                      key={account.accountId}
                      onClick={() => {
                        if (account?.bankInfo?.bankStatus !== 3)
                          handleSelectDestination(account);
                      }}
                      className={cn(
                        'px-4 py-3 cursor-pointer hover:bg-[#EBEBEB] border-b border-[#EBEBEB]',
                        {
                          'grayscale-100 cursor-not-allowed':
                            account?.bankInfo?.bankStatus === 3,
                        },
                      )}>
                      <div className="flex items-center gap-3">
                        {account?.bankInfo?.bankImageUrl ? (
                          <div className="w-8 h-8 bg-white rounded-full flex items-center overflow-hidden justify-center shrink-0 shadow-md">
                            <Image
                              src={account.bankInfo.bankImageUrl}
                              alt={account?.bankInfo?.bankName || ''}
                              width={24}
                              height={24}
                            />
                          </div>
                        ) : null}
                        <div
                          className="flex-1">
                          <div
                            className={cn('text-black text-sm break-all', {
                              'text-white/40':
                                account?.bankInfo?.bankStatus === 3,
                            })}>
                            {formatDestinationAccount(account)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <label className="block text-[#000] text-xs font-semibold">
              {t('amount')}
            </label>
            <Input
              label={undefined}
              placeholder={minDepositPlaceholder}
              value={formData.amount}
              onChange={(e) => onInputChange('amount', e.target.value)}
              numericOnly={true}
              variant="border"
              formatNumber={true}
            />
            {amountError && (
              <div className="text-red-500 text-xs mt-1">{amountError}</div>
            )}

            {/* Quick Amount Buttons */}
            <div className="md:grid hidden md:grid-cols-6 gap-1 mt-3 ">
              {quickAmounts.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleQuickAmountClick(amount)}
                  style={
                    Number(formData.amount) === Number(amount.replace(/[^\d]/g, ''))
                      ? {
                          background:
                            'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                        }
                      : undefined
                  }
                  className={cn(
                    'cursor-pointer hover:bg-[#B8E4F4] border border-[#EBEBEB] text-[#5E5E5E] px-1 xl:px-3 py-2 rounded-sm text-sm transition-colors',
                    Number(formData.amount) ===
                      Number(amount.replace(/[^\d]/g, ''))
                      ? 'text-[#0095E6] border !border-solid !border-[#0095E6]'
                      : 'bg-white',
                  )}>
                  {amount}
                </button>
              ))}
            </div>
            <div className="md:hidden grid grid-cols-4 gap-1 mt-3">
              {quickAmounts.slice(0, 4).map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleQuickAmountClick(amount)}
                  style={
                    Number(formData.amount) === Number(amount.replace(/[^\d]/g, ''))
                      ? {
                          background:
                            'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                        }
                      : undefined
                  }
                  className={cn(
                    'cursor-pointer hover:bg-[#B8E4F4] border border-[#EBEBEB] text-[#5E5E5E] px-3 py-2 rounded-sm text-sm transition-colors',
                    Number(formData.amount) ===
                      Number(amount.replace(/[^\d]/g, ''))
                      ? 'text-[#0095E6] border !border-solid !border-[#0095E6]'
                      : 'bg-white',
                  )}>
                  {amount}
                </button>
              ))}
            </div>
          </div>

          <PromotionSelection
            promotionSelected={formData.promotion}
            onInputChange={(e: string) => onInputChange('promotion', e)}
            promotions={
              selectedDestination ? promotionsWithPaymentMethod || [] : []
            }
            disabled={!selectedDestination}
          />

          <div className="space-y-2 mt-4">
            <label className="block text-[#000] text-xs font-semibold">
              {t('transferImage')}
            </label>
            <div className="bg-white p-3 rounded-lg border border-[#EBEBEB]">
              <input
                ref={transferInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={(e) =>
                  handleTransferImageChange(e.target.files?.[0])
                }
              />
              {!transferImage ? (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleTransferImageChange(e.dataTransfer.files?.[0]);
                  }}
                  className="w-full border border-dashed border-[#3B3B3B] rounded-lg py-4 px-3 flex items-center justify-center gap-3 text-sm text-[#8C8C8C] hover:border-[#0095E6] transition-colors"
                >
                  <span>{t('dropImageHereOr')}</span>
                  <button
                    type="button"
                    onClick={() => transferInputRef.current?.click()}
                    className="cursor-pointer bg-[#0095E6] font-medium hover:bg-[#0095E6]/80 text-white px-3 py-1.5 rounded-sm text-sm transition-colors"
                  >
                    {t('browseFiles')}
                  </button>
                </div>
              ) : (
                <div className="relative flex items-center w-full">
                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 rounded bg-[#1A1A1A] overflow-hidden">
                      <img
                        src={transferPreviewUrl}
                        alt={transferImage.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-black text-sm truncate max-w-[180px] max-[375px]:max-w-[120px]">
                        {transferImage.name}
                      </div>
                      <div className="text-xs text-gray-400 truncate max-w-[180px] max-[375px]:max-w-[120px]">
                        {t('uploadCompleted')}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveTransferImage}
                    className="ml-auto h-8 w-8 flex items-center justify-center rounded bg-[#ebebeb] text-red-400 hover:text-red-300 cursor-pointer"
                    aria-label="Remove image"
                  >
                    <PiTrash className="h-4 w-4" />
                  </button>
                </div>
              )}
              {transferImageError && (
                <div className="text-red-500 text-xs mt-2">
                  {transferImageError}
                </div>
              )}
            </div>
          </div>

          <div className="md:flex hidden justify-center">
            <Button
              onClick={handleDeposit}
              variant="solid-blue"
              disabled={!isFormComplete || isSubmitting}
              loading={isSubmitting}
              className={cn(
                'bg-[#0095E6] hover:bg-[#0095E6]/80 text-white mx-auto font-semibold py-3 rounded-lg transition-colors md:!w-[116px] w-full !justify-center',
                !isFormComplete &&
                  'opacity-50 cursor-not-allowed hover:bg-[#0095E6]/80',
              )}
              heightForce="!h-[36px]">
              {t('deposit')}
            </Button>
          </div>
          </form>
        </div>
        <div className="pt-4 block md:hidden w-full p-3 pb-6">
          <Button
            onClick={handleDeposit}
            variant="solid-blue"
            disabled={!isFormComplete || isSubmitting}
            loading={isSubmitting}
            className={cn(
              '!w-full !justify-center bg-[#0095E6] hover:bg-[#0095E6]/80 text-white font-semibold py-3 rounded-lg transition-colors',
              !isFormComplete &&
                'opacity-50 cursor-not-allowed hover:bg-[#0095E6]/80',
            )}>
            {t('deposit')}
          </Button>
        </div>
        {isSubmitting && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/45 backdrop-blur-[1px]">
            <div className="h-10 w-10 rounded-full border-2 border-[#F7F096]/30 border-t-[#F7F096] animate-spin" />
          </div>
        )}
      </div>
      <SelectDestinationModal
        showModal={showDestinationDropdown}
        setShowModal={setShowDestinationDropdown}
        destinationAccounts={destinationAccounts}
        handleSelectDestination={handleSelectDestination}
        modalRef={modalRef}
      />
    </>
  );
}

