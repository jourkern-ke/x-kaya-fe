'use client';

import Button from '@/app/components/Button';
import Image from 'next/image';
import React from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export interface LotteryCardProps {
  item: any;
  onClick?: () => void;
  isMobile?: boolean;
}

const LotteryCard: React.FC<LotteryCardProps> = ({
  item,
  onClick,
  isMobile,
}) => {
  const t = useTranslations('slots');

  return (
    <div
      className={cn(
        'group/item relative w-full max-w-[416px] rounded-lg cursor-pointer overflow-visible flex flex-col transition-all duration-300',
        isMobile ? 'p-2 gap-2' : 'p-[10px] gap-2'
      )}
      style={{
        backgroundImage: "url('/asset/promotions/bg_banner_desktop.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundImage = "url('/asset/promotions/bg_banner_desktop_hover.png')";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundImage = "url('/asset/promotions/bg_banner_desktop.png')";
      }}
      onClick={onClick}>
      <div className="relative overflow-clip">
        {item.image && item.image.trim() ? (
          <Image
            src={item.image}
            alt="bg"
            width={416}
            height={185}
            className="w-full h-auto transition-all duration-300 group-hover/item:opacity-40 group-hover/item:blur-[2px]"
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover/item:opacity-100 transform translate-y-full group-hover/item:translate-y-0 transition-all duration-300 ease-out">
          <div className="relative rounded-[7px] p-[1px]" style={{ background: 'linear-gradient(360deg, #E9B93F 0%, #F3E3B9 24.2%, #D79F14 48.8%, #F0D798 73.05%, #D79F14 96.88%)' }}>
            <Button
              className="text-sm font-medium !px-6 !rounded-[7px] text-white"
              style={{
                background: '#00A6FF',
                boxShadow: '0px 0px 24px 0px #B8E4F4',
              }}>
              {t('playNow')}
            </Button>
          </div>
        </div>
      </div>
      <p
        className={cn(
          'text-[#0D0D0D] font-normal line-clamp-1',
          isMobile ? 'text-[12px]' : 'md:text-[14px] text-[12px]'
        )}>
        {item.label}
      </p>
    </div>
  );
};

export default LotteryCard;
