import { cn } from '@/app/utils/utils';
import { useTranslations } from 'next-intl';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import type { CSSProperties } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import SelectPromotionModal from './bottomSheetMobile/SelectPromotionModal';

interface Promotion {
  promotionId: string;
  title: string;
  startTime?: string;
  endTime?: string;
  metadata: {
    isAutoApply?: boolean;
    bonusGrantMethod?: number;
    minDepositAmount?: number;
    turnoverMultiplier?: number;
  };
  isHide: boolean;
}

interface PromotionSelectionProps {
  promotionSelected: string;
  onInputChange: (value: string) => void;
  promotions: Promotion[];
  disabled?: boolean;
}

export default function PromotionSelection({
  promotionSelected,
  onInputChange,
  promotions,
  disabled = false,
}: PromotionSelectionProps) {
  const t = useTranslations('userInfo.deposit');
  const [showPromotionDropdown, setShowPromotionDropdown] = useState(false);
  const promotionRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownStyle, setDropdownStyle] = useState<CSSProperties | null>(null);

  const filteredPromotions = useMemo(() => {
    return promotions?.filter((promotion) => promotion.isHide === false) || [];
  }, [promotions]);

  const selectedPromotion = useMemo(() => {
    return filteredPromotions.find(
      (promo) => promo.promotionId === promotionSelected,
    );
  }, [promotionSelected, filteredPromotions]);

  const updateDropdownPosition = useCallback(() => {
    if (!promotionRef.current) return;
    const rect = promotionRef.current.getBoundingClientRect();
    setDropdownStyle({
      position: 'fixed',
      top: rect.bottom + 4,
      left: rect.left,
      width: rect.width,
      zIndex: 50,
    });
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        modalRef.current.contains(event.target as Node)
      ) {
        return;
      }
      if (
        dropdownRef.current &&
        dropdownRef.current.contains(event.target as Node)
      ) {
        return;
      }
      if (
        promotionRef.current &&
        !promotionRef.current.contains(event.target as Node)
      ) {
        setShowPromotionDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (disabled) {
      setShowPromotionDropdown(false);
      return;
    }

    if (!showPromotionDropdown) return;
    updateDropdownPosition();

    const handleScrollOrResize = () => {
      updateDropdownPosition();
    };

    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);

    return () => {
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [disabled, showPromotionDropdown, updateDropdownPosition]);

  const handleSelectPromotion = (promotion: Promotion) => {
    onInputChange(promotion.promotionId);
    setShowPromotionDropdown(false);
  };

  return (
    <div className="space-y-2 mb-0">
      <label className="block text-[#555555] text-xs font-semibold">
        {t('promotion')}
      </label>
      <div className="relative" ref={promotionRef}>
        <div
          onClick={() => {
            if (disabled) return;
            setShowPromotionDropdown(!showPromotionDropdown);
          }}
          className={cn(
            'w-full bg-white border hover:border-[#0095E6] rounded-lg p-3 py-[11px] text-[#5E5E5E] cursor-pointer flex items-center justify-between',
            disabled
              ? 'border-[#EBEBEB] opacity-50 cursor-not-allowed'
              : !showPromotionDropdown
              ? 'border-[#EBEBEB]'
              : 'border-[#0095E6]',
          )}>
          {selectedPromotion ? (
            <div className="text-white text-sm">{selectedPromotion.title}</div>
          ) : (
            <span className="text-gray-400">{t('select')}</span>
          )}
          {showPromotionDropdown && !disabled ? (
            <FaChevronUp className="text-[#0095E6]" />
          ) : (
            <FaChevronDown className="text-[#0095E6]" />
          )}
        </div>

        {!disabled &&
          showPromotionDropdown &&
          dropdownStyle &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              ref={dropdownRef}
              style={dropdownStyle}
              className="md:block hidden bg-white border border-[#EBEBEB] rounded-lg max-h-[160px] overflow-y-auto shadow-lg"
            >
              {filteredPromotions.length === 0 ? (
                <div className="px-4 py-3 text-sm text-black">
                  {t('noPromotion')}
                </div>
              ) : (
                filteredPromotions.map((promotion) => {
                  const isAutoApply = promotion.metadata?.isAutoApply !== false;
                  return (
                    <div
                      key={promotion.promotionId}
                      onClick={() => {
                        if (!isAutoApply) return;
                        handleSelectPromotion(promotion);
                      }}
                      className={cn(
                        'px-4 py-3',
                        isAutoApply
                          ? 'cursor-pointer hover:bg-gray-800'
                          : 'cursor-not-allowed opacity-50',
                      )}
                    >
                      <div className="text-white text-sm">
                        {promotion.title}
                      </div>
                    </div>
                  );
                })
              )}
            </div>,
            document.body
          )}
      </div>
      <SelectPromotionModal
        showModal={!disabled && showPromotionDropdown}
        setShowModal={setShowPromotionDropdown}
        promotions={filteredPromotions}
        promotionSelected={promotionSelected}
        onSelectPromotion={handleSelectPromotion}
        modalRef={modalRef}
      />
    </div>
  );
}
