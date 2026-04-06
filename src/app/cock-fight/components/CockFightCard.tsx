'use client';

import Button from '@/app/components/Button';
import { cn } from '@/app/utils/utils';
import Image from 'next/image';
import React from 'react';
import { useTranslations } from 'next-intl';

export interface CockFightCardProps {
  item: any;
  onClick?: () => void;
  isMobile?: boolean;
}

const CockFightCard: React.FC<CockFightCardProps> = ({
  item,
  onClick,
  isMobile = false,
}) => {
  const t = useTranslations('slots');

  return (
    <div
      className={cn(
        'group relative w-full cursor-pointer rounded-lg overflow-visible bg-[#2C2C2C] hover:bg-gradient-to-b hover:from-[#2c2c2c2c] hover:to-[#a67a008d]  flex flex-col   border-[#F7F096]',
        isMobile ? 'border-none p-2 gap-2' : 'border p-[10px] gap-4'
      )}
      onClick={onClick}>
      <div className="relative bg-black rounded-lg overflow-clip">
        {item.image && item.image.trim() ? (
          <Image
            src={item.image}
            alt="bg"
            width={800}
            height={1053}
            className=" object-cover w-full h-auto transition-opacity duration-300 group-hover:opacity-30 "
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-full group-hover:translate-y-0 transition-all duration-300 ease-out">
          <Button variant={'primary'} className="text-sm font-medium !px-6">
            {t('playNow')}
          </Button>
        </div>
      </div>
      <p
        className={cn(
          'text-white font-semibold font-orbitron',
          isMobile ? 'text-[12px]' : 'text-base'
        )}>
        {item.name}
      </p>
    </div>
  );
};

export default CockFightCard;
