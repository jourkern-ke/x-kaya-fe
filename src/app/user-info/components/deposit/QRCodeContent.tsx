import React, { useEffect, useState, useMemo } from 'react';
import Button from '@/app/components/Button';
import Input, { formatNumberWithCommas } from '@/app/components/Input';
import { QRCode } from 'react-qrcode-logo';
import { PiCheckLight, PiCopyLight } from 'react-icons/pi';
import { useTranslations } from 'next-intl';
import { cn } from '@/app/utils/utils';
import Image from 'next/image';
import PromotionSelection from './PromotionSelection';
import useDeposit from '@/app/hooks/useDeposit';
import { formatNumber } from '@/app/utils/format';
import { useAuth } from '@/app/providers/AuthProvider';
import { toastCustom } from '@/app/components/toast/custom';
import { useCountdownTo } from '@/app/utils/countdown';
import usePromotionPending from '../../logic/usePromotionPending';
import { useUserBalance } from '@/app/hooks/useUserBalance';

export default function QRCodeContent({
  routeHistory,
}: {
  routeHistory: () => void;
}) {
  const t = useTranslations('userInfo.deposit');
  const { depositQrcodeMethods, createDeposit, checkBonusAndProceed } =
    useDeposit();
  const [copyName, setCopyName] = useState(false);
  const [copyAccountNumber, setCopyAccountNumber] = useState(false);
  const [copyTransactionCode, setCopyTransactionCode] = useState(false);
  const { refetch } = useUserBalance();

  const {
    promotionsPending,
    getPromotionPending,
    setPromotionsPending,
    getPromotionWithPaymentMethod,
    promotionsWithPaymentMethod,
  } = usePromotionPending();
  const ewalletData = useMemo(
    () =>
      promotionsPending
        ? promotionsPending.find(
            (item: any) => item.paymentMethodCode === 'qrcode',
          )
        : null,
    [promotionsPending],
  );

  const [loading, setLoading] = useState(false);
  const [localDepositData, setLocalDepositData] = useState<any>(null);
  const [countdownEndAt, setCountdownEndAt] = useState<string | null>(null);
  const { userInfo, getBalance } = useAuth();

  const [formData, setFormData] = useState({
    bankId: '',
    amount: '',
    promotion: '',
    note: '',
  });

  const countdownTarget = useMemo(() => {
    return (
      countdownEndAt ||
      localDepositData?.expiredAt ||
      ewalletData?.expiredAt ||
      new Date()
    );
  }, [countdownEndAt, localDepositData?.expiredAt, ewalletData?.expiredAt]);

  useCountdownTo(
    countdownTarget,
    () => {
      setFormData({
        bankId: '',
        amount: '',
        promotion: '',
        note: '',
      });
      setLocalDepositData(null);
      setCountdownEndAt(null);
      setPromotionsPending(
        promotionsPending.filter(
          (item: any) => item.transactionID !== ewalletData?.transactionID,
        ),
      );
      setShowQRInfo(false);
      refetch();
    },
  );

  const [showQRInfo, setShowQRInfo] = useState(() => {
    if (
      ewalletData?.expiredAt &&
      new Date(ewalletData.expiredAt).getTime() > Date.now()
    ) {
      return true;
    }
    return false;
  });

  const [amountError, setAmountError] = useState('');

  const selectedPromotion = useMemo(() => {
    if (!promotionsWithPaymentMethod || !formData.promotion) return null;
    return (
      promotionsWithPaymentMethod.find(
        (promo: any) => promo.promotionId === formData.promotion,
      ) || null
    );
  }, [formData.promotion, promotionsWithPaymentMethod]);

  const minDepositPlaceholder = useMemo(() => {
    const baseMin = 10000;
    const promoMin = Number(selectedPromotion?.metadata?.minDepositAmount ?? 0);
    const displayMin = Math.max(baseMin, promoMin);

    return displayMin > 0
      ? `Min dep Rp. ${formatNumberWithCommas(String(displayMin))}`
      : t('minAmountPlaceholder');
  }, [selectedPromotion, t]);

  const validateAmount = (amount: string): string => {
    const numericAmount = parseFloat(amount);
    const promoMin = Number(selectedPromotion?.metadata?.minDepositAmount ?? 0);

    if (amount && isNaN(numericAmount)) {
      return t('validation.minimumDepositQrcode', {
        min: formatNumberWithCommas(String(10000)),
        max: formatNumberWithCommas(String(10000000)),
      });
    }

    if (amount && promoMin > 0 && numericAmount < promoMin) {
      return t('validation.minimumDepositPromotion', {
        min: formatNumberWithCommas(String(promoMin)),
      });
    }

    if (amount && (numericAmount < 10000 || numericAmount > 10000000)) {
      return t('validation.minimumDepositQrcode', {
        min: formatNumberWithCommas(String(10000)),
        max: formatNumberWithCommas(String(10000000)),
      });
    }
    return '';
  };

  const onInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field === 'amount') {
      const error = validateAmount(value);
      setAmountError(error);
    }
  };

  const isFormComplete = useMemo(() => {
    return !!(
      formData.amount &&
      parseFloat(formData.amount) > 0 &&
      !amountError
    );
  }, [formData.amount, amountError]);

  const quickAmounts = [
    t('quickAmounts.50k'),
    t('quickAmounts.100k'),
    t('quickAmounts.200k'),
    t('quickAmounts.300k'),
    t('quickAmounts.400k'),
    t('quickAmounts.500k'),
  ];

  const handleQuickAmountClick = (amount: string) => {
    const cleanAmount = amount.replace(/,/g, '');
    onInputChange('amount', cleanAmount);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleDeposit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const proceedWithDeposit = async () => {
      if (!isFormComplete || loading) {
        return;
      }

      try {
        setLoading(true);
        const amountValidationError = validateAmount(formData.amount);
        if (amountValidationError) {
          setAmountError(amountValidationError);
          return;
        }

        if (!depositQrcodeMethods || !formData.amount) {
          toastCustom.error('Please fill in all required fields');
          return;
        }

        const depositData = {
          paymentID: depositQrcodeMethods[0]?.paymentMethodID || '',
          originalAmount: Number(formData.amount),
          promotionID: formData.promotion || '',
          bankID: depositQrcodeMethods[0]?.bank[0]?.bankId,
          accountID: depositQrcodeMethods[0]?.bank[0]?.bankAccount[0].accountId,
          userId: userInfo?.userId || '',
        };

        const response = await createDeposit(depositData);

        if (response.success) {
          await getPromotionPending();
          await getPromotionWithPaymentMethod(
            depositQrcodeMethods[0].paymentMethodID,
          );
          setLocalDepositData(response.data);
          const responseExpiredAt = (response.data as { expiredAt?: string })
            ?.expiredAt;
          const isResponseExpiredAtValid =
            !!responseExpiredAt &&
            new Date(responseExpiredAt).getTime() > Date.now();
          setCountdownEndAt(
            isResponseExpiredAtValid
              ? responseExpiredAt
              : new Date(Date.now() + 5 * 60 * 1000).toISOString(),
          );
          setShowQRInfo(true);
        }
      } catch (error) {
        console.error('Deposit creation failed:', error);
      } finally {
        setLoading(false);
      }
    };
    await checkBonusAndProceed(proceedWithDeposit, formData.promotion);
  };

  useEffect(() => {
    if (
      ewalletData?.expiredAt &&
      new Date(ewalletData.expiredAt).getTime() > Date.now()
    ) {
      setShowQRInfo(true);
      setCountdownEndAt(ewalletData.expiredAt);
    } else if (!localDepositData) {
      setShowQRInfo(false);
      setCountdownEndAt(null);
    }
  }, [ewalletData, localDepositData]);

  useEffect(() => {
    if (showQRInfo && !countdownEndAt) {
      setCountdownEndAt(
        new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      );
    }
  }, [showQRInfo, countdownEndAt]);

  useEffect(() => {
    if (depositQrcodeMethods && depositQrcodeMethods.length > 0) {
      getPromotionWithPaymentMethod(depositQrcodeMethods[0].paymentMethodID);
    }
  }, [depositQrcodeMethods]);

  if (showQRInfo) {
    const displayData = localDepositData || ewalletData;
    return (
      <>
        <div className="space-y-6 flex flex-1 flex-col">
          <div className="bg-black-850 md:border border-[#F7F096] rounded-lg p-6 m-3 md:m-0">
            <div className="flex flex-col gap-6">
              <div className="flex justify-center flex-col items-center w-full bg-gradient-to-r from-stone-800/0 via-stone-700 to-stone-800/0">
                <div
                  className="w-full h-[1px]"
                  style={{
                    background:
                      'linear-gradient(270deg, rgba(134, 101, 28, 0.00) 10%, #F5B11F 50%, rgba(134, 101, 28, 0.00) 90%)',
                  }}
                />
                <span className="text-white text-2xl font-bold py-2">
                  {formatNumber(displayData?.amount || 0)} IDR
                </span>
                <div
                  className="w-full h-[1px]"
                  style={{
                    background:
                      'linear-gradient(270deg, rgba(134, 101, 28, 0.00) 10%, #F5B11F 50%, rgba(134, 101, 28, 0.00) 90%)',
                  }}
                />
              </div>

              <div className=" md:flex hidden justify-center">
                <div className="flex flex-col items-center gap-4">
                  <span className="text-xs text-[#FFF29C] font-semibold">
                    {t('qrCodeInfo.transactionId')}: {displayData?.transactionID || '-'}
                  </span>
                  {displayData?.qr ? (
                    <Image
                      src={displayData.qr}
                      alt="Deposit QR Code"
                      width={192}
                      height={192}
                      className="w-[192px] h-[192px] object-contain"
                    />
                  ) : (
                    <QRCode
                      value={formData.amount}
                      bgColor="#ffffff"
                      fgColor="#070709"
                      logoPaddingStyle="square"
                      logoPadding={3}
                      removeQrCodeBehindLogo
                      logoWidth={28}
                      logoHeight={28}
                      style={{
                        width: '192px',
                        height: '193px',
                      }}
                      size={192}
                      enableCORS={true}
                    />
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="md:hidden flex justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs text-[#00A6FF] font-semibold">
                      {t('qrCodeInfo.transactionId')}: {displayData?.transactionID || '-'}
                    </span>
                    {displayData?.qr ? (
                      <Image
                        src={displayData.qr}
                        alt="Deposit QR Code"
                        width={192}
                        height={192}
                        className="w-[192px] h-[192px] object-contain"
                      />
                    ) : (
                      <QRCode
                        value={displayData?.amount?.toString() || ''}
                        bgColor="#ffffff"
                        fgColor="#070709"
                        logoPaddingStyle="square"
                        logoPadding={3}
                        removeQrCodeBehindLogo
                        logoWidth={28}
                        logoHeight={28}
                        style={{
                          width: '192px',
                          height: '193px',
                        }}
                        size={192}
                        enableCORS={true}
                      />
                    )}
                  </div>
                </div>

                {/* <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 text-sm">
                      {t('qrCodeInfo.bank')}
                    </span>
                    <div className="flex items-center gap-2 mr-6">
                      {ewalletData?.bankImageUrl && (
                        <Image
                          src={ewalletData.bankImageUrl}
                          alt={ewalletData?.bankCode || ''}
                          width={24}
                          height={24}
                          className="h-6 w-auto"
                        />
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 text-sm">
                      {t('qrCodeInfo.destinationAccount')}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-white">
                        {ewalletData?.bankAccountHolder}
                      </span>
                      <button
                        onClick={() => {
                          if (copyName) return;
                          setCopyName(true);
                          handleCopy(ewalletData?.bankAccountHolder || '');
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
                      <span className="text-white">
                        {ewalletData?.bankAccount}
                      </span>
                      <button
                        onClick={() => {
                          if (copyAccountNumber) return;
                          setCopyAccountNumber(true);
                          handleCopy(ewalletData?.bankAccount || '');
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
                      <span className="text-white"></span>
                      <button
                        onClick={() => {
                          if (copyTransactionCode) return;
                          setCopyTransactionCode(true);
                          handleCopy('');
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
                </div> */}
              </div>
            </div>
          </div>
        </div>

        <div className="md:pt-4 md:m-0 m-3 md:mt-6 mb-6 md:mb-0 ">
          <Button
            onClick={() => {
              setFormData({
                bankId: '',
                amount: '',
                promotion: '',
                note: '',
              });
              routeHistory();
            }}
            variant="primary"
            className="md:!w-[116px] w-full !justify-center bg-yellow-600 hover:bg-yellow-700 text-black font-semibold py-3 rounded-lg transition-colors ">
            {t('deposit')}
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex flex-1 flex-col ">
        <form className="space-y-6 bg-white p-4 md:rounded-lg">
          <div className="space-y-2">
            <label className="block text-[#555555] text-xs font-semibold">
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

            <div className="md:grid hidden grid-cols-6 gap-1 mt-3">
              {quickAmounts.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleQuickAmountClick(amount)}
                  style={
                    Number(formData.amount) === Number(amount.replaceAll(/,/g, ''))
                      ? {
                          background:
                            'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                        }
                      : undefined
                  }
                  className={cn(
                    'cursor-pointer hover:bg-[#B8E4F4] border border-[#EBEBEB] text-[#5E5E5E] px-1 xl:px-3 py-2 rounded-sm text-sm transition-colors',
                    Number(formData.amount) ===
                      Number(amount.replaceAll(/,/g, ''))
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
                    Number(formData.amount) === Number(amount.replaceAll(/,/g, ''))
                      ? {
                          background:
                            'linear-gradient(180deg, #88D3FC, #fff), linear-gradient(270deg, #88D3FC 0%, rgba(136, 211, 252, 0) 55%)',
                        }
                      : undefined
                  }
                  className={cn(
                    'cursor-pointer hover:bg-[#B8E4F4] border border-[#EBEBEB] text-[#5E5E5E] px-3 py-2 rounded-sm text-sm transition-colors',
                    Number(formData.amount) ===
                      Number(amount.replaceAll(/,/g, ''))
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
            promotions={promotionsWithPaymentMethod || []}
          />

          <div className="pt-4 md:flex hidden justify-center">
            <Button
              onClick={handleDeposit}
              variant="solid-blue"
              disabled={!isFormComplete || loading}
              loading={loading}
              className={cn(
                'text-white font-semibold py-3 !px-1 rounded-lg transition-colors !w-[149px] !justify-center',
              )}
              heightForce="!h-[36px]">
              {t('getQRCode')}
            </Button>
          </div>
        </form>
      </div>
      <div className="pt-4 block md:hidden w-full p-3 pb-6">
        <Button
          onClick={handleDeposit}
          variant="solid-blue"
          disabled={!isFormComplete || loading}
          loading={loading}
          className={cn(
            '!w-full !justify-center bg-[#0095E6] hover:bg-[#0095E6]/80 text-white font-semibold py-3 rounded-lg transition-colors',
          )}>
          {t('getQRCode')}
        </Button>
      </div>
    </>
  );
}
