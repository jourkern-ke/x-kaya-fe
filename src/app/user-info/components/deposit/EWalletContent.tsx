import React, { useState, useEffect, useRef, useMemo } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Button from '@/app/components/Button';
import Input, { formatNumberWithCommas } from '@/app/components/Input';
import { QRCode } from 'react-qrcode-logo';
import { PiCheckLight, PiCopyLight } from 'react-icons/pi';
import { useTranslations } from 'next-intl';
import { cn } from '@/app/utils/utils';
import PromotionSelection from './PromotionSelection';
import Image from 'next/image';
import SelectEWalletModal from './bottomSheetMobile/SelectEWalletModal';
import useDeposit from '@/app/hooks/useDeposit';
import { DepositBank } from '@/app/services/bank/types';
import { formatNumber } from '@/app/utils/format';
import { useAuth } from '@/app/providers/AuthProvider';
import { toastCustom } from '@/app/components/toast/custom';
import { useCountdownTo } from '@/app/utils/countdown';
import usePromotionPending from '../../logic/usePromotionPending';
import { useUserBalance } from '@/app/hooks/useUserBalance';

export default function EWalletContent({
  routeHistory,
}: {
  routeHistory: () => void;
}) {
  const t = useTranslations('userInfo.deposit');
  const { depositEWalletMethods, createDeposit, checkBonusAndProceed } =
    useDeposit();

  const [copyName, setCopyName] = useState(false);
  const [copyAccountNumber, setCopyAccountNumber] = useState(false);
  const [copyTransactionCode, setCopyTransactionCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const { userInfo } = useAuth();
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
            (item: any) => item.paymentMethodCode === 'ewallet',
          )
        : null,
    [promotionsPending],
  );

  const [formattedTime, isRunning, start, pause, reset] = useCountdownTo(
    ewalletData?.expiredAt || new Date(),
    () => {
      setFormData({
        eWallet: '',
        amount: '',
        promotion: '',
        note: '',
      });
      setPromotionsPending(
        promotionsPending.filter(
          (item: any) => item.transactionID !== ewalletData?.transactionID,
        ),
      );
      setShowQRInfoEWallet(false);
      refetch();
    },
  );
  const [showQRInfo, setShowQRInfoEWallet] = useState(false);

  const [formData, setFormData] = useState({
    eWallet: '',
    amount: '',
    promotion: '',
    note: '',
  });

  const [amountError, setAmountError] = useState('');

  const onInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field === 'amount') {
      if (formData?.eWallet) {
        const error = validateAmount(value);
        setAmountError(error);
      }
    }
  };

  const [showEWalletDropdown, setShowEWalletDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const eWalletRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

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

  const handleSelectEWallet = (wallet: DepositBank) => {
    onInputChange('eWallet', wallet.bankId);
    setShowEWalletDropdown(false);
    setSearchTerm('');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && modalRef.current.contains(event.target as Node)) {
        return;
      }
      if (
        eWalletRef.current &&
        !eWalletRef.current.contains(event.target as Node)
      ) {
        setShowEWalletDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (depositEWalletMethods && depositEWalletMethods.length > 0) {
      getPromotionWithPaymentMethod(depositEWalletMethods[0].paymentMethodID);
    }
  }, [depositEWalletMethods]);

  const filteredEWallets = useMemo(() => {
    if (
      !depositEWalletMethods ||
      !depositEWalletMethods[0] ||
      !depositEWalletMethods[0].bank
    )
      return [];
    if (!searchTerm) return depositEWalletMethods[0].bank;
    return depositEWalletMethods[0].bank.filter((wallet) =>
      wallet.bankName.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm, depositEWalletMethods]);

  const selectedEWallet =
    depositEWalletMethods?.[0]?.bank?.find(
      (wallet) => wallet.bankId === formData.eWallet,
    ) || null;

  const selectedPromotion = useMemo(() => {
    if (!promotionsWithPaymentMethod || !formData.promotion) return null;
    return (
      promotionsWithPaymentMethod.find(
        (promo: any) => promo.promotionId === formData.promotion,
      ) || null
    );
  }, [formData.promotion, promotionsWithPaymentMethod]);

  const minDepositPlaceholder = useMemo(() => {
    const walletMin = Number(selectedEWallet?.minDepositAmount ?? 0);
    const promoMin = Number(selectedPromotion?.metadata?.minDepositAmount ?? 0);
    const displayMin = Math.max(walletMin, promoMin);

    return displayMin > 0
      ? `Min dep Rp. ${formatNumberWithCommas(String(displayMin))}`
      : t('minAmountPlaceholder');
  }, [selectedEWallet?.minDepositAmount, selectedPromotion, t]);

  const isFormComplete = useMemo(() => {
    return !!(
      formData.eWallet &&
      formData.amount &&
      parseFloat(formData.amount) > 0 &&
      !amountError
    );
  }, [formData.eWallet, formData.amount, amountError]);

  const validateAmount = (amount: string): string => {
    const numericAmount = parseFloat(amount);
    const min = Number(selectedEWallet?.minDepositAmount ?? 0);
    const max = Number(selectedEWallet?.maxDepositAmount ?? 0);
    const promoMin = Number(selectedPromotion?.metadata?.minDepositAmount ?? 0);

    if (amount && isNaN(numericAmount)) {
      return t('validation.minimumDepositQrcode', {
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
      return t('validation.minimumDepositQrcode', {
        min: formatNumberWithCommas(String(min)),
        max: formatNumberWithCommas(String(max)),
      });
    }
    return '';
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

        if (!selectedEWallet || !formData.amount) {
          toastCustom.error('Please fill in all required fields');
          return;
        }

        const depositData = {
          paymentID: depositEWalletMethods?.[0]?.paymentMethodID || '',
          originalAmount: Number(formData.amount),
          promotionID: formData.promotion || '',
          bankID: selectedEWallet.bankId,
          accountID: selectedEWallet.bankAccount?.[0]?.accountId,
          userId: userInfo?.userId || '',
        };

        const response = await createDeposit(depositData);

        if (response.success) {
          await getPromotionPending();
          await getPromotionWithPaymentMethod(
            depositEWalletMethods?.[0]?.paymentMethodID || ''
          );
          setTimeout(() => {
            routeHistory();
          }, 1000);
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
    setShowQRInfoEWallet(false);
  }, [ewalletData]);

  if (showQRInfo) {
    return (
      <>
        <div className="space-y-6 flex flex-1 flex-col">
          <div className="bg-black-850 md:border border-[#F7F096] rounded-lg  p-6 m-3 md:m-0">
            <div className="flex gap-6">
              <div className="hidden md:flex justify-center">
                {ewalletData?.qr ? (
                  <Image
                    src={ewalletData.qr}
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

              <div className="flex-1 space-y-4">
                <div className="md:hidden flex justify-center">
                  {ewalletData?.qr ? (
                    <Image
                      src={ewalletData.qr}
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
                {/* Amount */}
                <div className="flex justify-center flex-col items-center w-full bg-gradient-to-r from-stone-800/0 via-stone-700 to-stone-800/0">
                  <div
                    className="w-full h-[1px]"
                    style={{
                      background:
                        'linear-gradient(270deg, rgba(134, 101, 28, 0.00) 10%, #F5B11F 50%, rgba(134, 101, 28, 0.00) 90%)',
                    }}
                  />
                  <span className="text-white text-2xl font-bold py-2">
                    {formatNumber(ewalletData?.amount || '0')} IDR
                  </span>
                  <div
                    className="w-full h-[1px]"
                    style={{
                      background:
                        'linear-gradient(270deg, rgba(134, 101, 28, 0.00) 10%, #F5B11F 50%, rgba(134, 101, 28, 0.00) 90%)',
                    }}
                  />
                </div>

                {/* Account Details */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 text-sm">
                      {t('qrCodeInfo.eWallet')}
                    </span>
                  <div className="flex items-center gap-2 mr-6">
                    {ewalletData?.bankImageUrl &&
                    ewalletData.bankImageUrl.trim() ? (
                      <Image
                        src={ewalletData.bankImageUrl}
                        alt={ewalletData?.bankCode || ''}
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
                </div>
              </div>
            </div>
            <div className="text-[#FF3D3F] text-base font-medium flex justify-center mt-3">
              {formattedTime}
            </div>
          </div>
        </div>
        <div className="pt-4 block w-full p-3 pb-6">
          <Button
            onClick={() => {
              routeHistory();
            }}
            variant="primary"
            heightForce="!h-[36px]"
            className="bg-yellow-600 hover:bg-yellow-700 text-black font-semibold py-3 rounded-lg transition-colors  m-0 md:mt-6 mb-6 md:mb-0 !justify-center md:!w-[116px] w-full">
            {t('deposit')}
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex flex-1 flex-col">
        <form className="space-y-6 md:bg-transparent bg-[#151515] backdrop-blur-[18px] md:m-0 m-3 p-3 md:p-0 md:pt-0 pt-5 rounded-lg">
          <div className="space-y-2">
            <label className="block text-gray-300 text-sm font-semibold">
              {t('chooseEWallet')}
            </label>
            <div className="relative" ref={eWalletRef}>
              <div
                onClick={() => setShowEWalletDropdown(!showEWalletDropdown)}
                className={cn(
                  'w-full bg-white border hover:border-[#0095E6] rounded-lg p-3 text-[#5E5E5E] cursor-pointer flex items-center justify-between',
                  !showEWalletDropdown
                    ? 'border-[#464646]'
                    : 'border-[#0095E6]',
                )}>
                {selectedEWallet ? (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center px-1 overflow-clip">
                      <Image
                        src={selectedEWallet.bankImageUrl}
                        alt={selectedEWallet.bankName}
                        width={24}
                        height={24}
                        className="w-full h-auto rounded-full"
                      />
                    </div>
                    <span className="text-white text-sm font-medium">
                      {selectedEWallet.bankName}
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-400">{t('select')}</span>
                )}
                {showEWalletDropdown ? (
                  <FaChevronUp className="text-[#FFF29C]" />
                ) : (
                  <FaChevronDown className="text-[#FFF29C]" />
                )}
              </div>

              {showEWalletDropdown && (
                <div className="hidden md:block absolute top-full left-0 right-0 bg-[#262626] border border-yellow-500/20 rounded-lg mt-1 z-10 max-h-60 overflow-y-auto no-scrollbar">
                  {filteredEWallets.map((wallet) => (
                    <div
                      key={wallet.bankId}
                      onClick={() => {
                        if (wallet?.bankStatus !== 3)
                          handleSelectEWallet(wallet);
                      }}
                      className={cn(
                        `px-4 py-3 cursor-pointer hover:bg-gray-800`,
                        {
                          'cursor-not-allowed': wallet?.bankStatus === 3,
                        },
                      )}>
                      <div className="flex items-center gap-2">
                        <Image
                          src={wallet.bankImageUrl}
                          alt={wallet.bankName}
                          width={32}
                          height={32}
                          className={cn({
                            'grayscale-50': wallet?.bankStatus === 3,
                          })}
                        />
                        <span
                          className={cn('text-white text-sm font-medium', {
                            'text-white/50': wallet?.bankStatus === 3,
                          })}>
                          {wallet.bankName}
                        </span>

                        {wallet?.bankAccount?.[0]?.accountNumber && (
                          <span
                            className={cn('text-white text-sm font-medium', {
                              'text-white/50': wallet?.bankStatus === 3,
                            })}>
                            {' '}
                            - {wallet.bankAccount?.[0]?.accountNumber}
                          </span>
                        )}

                        {wallet?.bankAccount?.[0]?.accountName && (
                          <span
                            className={cn('text-white text-sm font-medium', {
                              'text-white/50': wallet?.bankStatus === 3,
                            })}>
                            {' '}
                            - {wallet.bankAccount?.[0]?.accountName}
                          </span>
                        )}

                        {wallet?.bankStatus === 3 && (
                          <div className="grayscale-0 bg-[linear-gradient(90deg,#ECD06F_6.47%,#F7F096_100%)] px-1 rounded-[50px] h-5 flex items-center justify-center text-[#111111] text-[10px] text-center">
                            {t('status.maintenance')}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-gray-300 text-sm font-semibold">
              {t('amount')}
            </label>
            <Input
              label={undefined}
              placeholder={minDepositPlaceholder}
              value={formData.amount}
              onChange={(e) => onInputChange('amount', e.target.value)}
              numericOnly={true}
              variant="border"
              icon={null}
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
                  className={cn(
                    'cursor-pointer bg-black-850 hover:bg-yellow-200/20 border-t-[1px] border-t-[#FFFFFF33] border-r-[1px] border-r-[#FFFFFF11] border-b-0 border-l-[1px] border-l-[#FFFFFF11]   text-white px-3 py-2 rounded-sm text-sm transition-colors',
                    Number(formData.amount) ===
                      Number(amount.replaceAll(/,/g, ''))
                      ? 'bg-yellow-200/20'
                      : 'bg-black-850',
                  )}>
                  {amount}
                </button>
              ))}
            </div>
            <div className="grid md:hidden grid-cols-4 gap-1 mt-3">
              {quickAmounts.slice(0, 4).map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleQuickAmountClick(amount)}
                  className={cn(
                    'cursor-pointer bg-black-850 hover:bg-yellow-200/20 border-t-[1px] border-t-[#FFFFFF33] border-r-[1px] border-r-[#FFFFFF11] border-b-0 border-l-[1px] border-l-[#FFFFFF11]   text-white px-3 py-2 rounded-sm text-sm transition-colors',
                    Number(formData.amount) ===
                      Number(amount.replaceAll(/,/g, ''))
                      ? 'bg-yellow-200/20'
                      : 'bg-black-850',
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

          <div className="pt-4 md:block hidden">
            <Button
              onClick={handleDeposit}
              variant="primary"
              disabled={!isFormComplete || loading}
              loading={loading}
              className={cn(
                'bg-yellow-600 hover:bg-yellow-700 text-black font-semibold py-3 !px-1 rounded-lg transition-colors !w-[149px] !justify-center',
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
          variant="primary"
          disabled={!isFormComplete || loading}
          loading={loading}
          className={cn(
            '!w-full !justify-center bg-yellow-600 hover:bg-yellow-700 text-black font-semibold py-3 rounded-lg transition-colors',
          )}>
          {t('getQRCode')}
        </Button>
      </div>

      <SelectEWalletModal
        showModal={showEWalletDropdown}
        setShowModal={setShowEWalletDropdown}
        eWallets={filteredEWallets}
        handleSelectEWallet={handleSelectEWallet}
        modalRef={modalRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
    </>
  );
}
