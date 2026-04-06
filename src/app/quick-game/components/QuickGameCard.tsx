'use client';

import Button from '@/app/components/Button';
import Image from 'next/image';
import React, { useState, useMemo, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { THUMB_GAME_DEFAULT } from '@/app/utils/constants';

export interface QuickGameCardProps {
  item: any;
  onClick?: (id: any) => void;
  priority?: boolean;
}

const sanitizeImageSrc = (src?: string) => {
  if (typeof src !== 'string') return THUMB_GAME_DEFAULT;
  const trimmed = src.trim();
  return trimmed || THUMB_GAME_DEFAULT;
};

const QuickGameCard: React.FC<QuickGameCardProps> = ({
  item,
  onClick,
  priority = false,
}) => {
  const t = useTranslations('slots');
  const itemImageSrc = sanitizeImageSrc(
    item.image ?? item.imageUrl ?? THUMB_GAME_DEFAULT
  );
  const [imageSrc, setImageSrc] = useState<string>(itemImageSrc);
  const [hasError, setHasError] = useState(false);

  // Update image source when item changes
  useEffect(() => {
    setImageSrc(itemImageSrc);
    setHasError(false);
  }, [itemImageSrc, item.id]);

  // Memoize image source to avoid unnecessary re-renders
  const finalImageSrc = useMemo(() => {
    if (hasError) return THUMB_GAME_DEFAULT;
    return sanitizeImageSrc(imageSrc);
  }, [hasError, imageSrc]);

  const handleImageError = () => {
    if (!hasError) {
      setHasError(true);
      setImageSrc(THUMB_GAME_DEFAULT);
    }
  };

  return (
    <div
      className="group relative w-full rounded-lg overflow-visible bg-black-850 flex flex-col md:p-[10px] p-2 md:pb-2 gap-2 cursor-pointer transition-all duration-300"
      style={{
        backgroundImage: "url('/asset/banner/banner-card-game.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundImage = "url('/asset/banner/banner-card-game-hover.png')";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundImage = "url('/asset/banner/banner-card-game.png')";
      }}
      onClick={() => onClick && onClick(item.id)}>
      <div className="relative overflow-clip w-full rounded-lg aspect-square">
        <Image
          src={finalImageSrc}
          alt={item.name || 'Game image'}
          fill
          sizes="(max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
          className=" object-cover rounded-[8px] transition-all duration-300 group-hover:opacity-40 group-hover:blur-[2px] "
          onError={handleImageError}
          loading={priority ? undefined : 'lazy'}
          priority={priority}
          quality={85}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-full group-hover:translate-y-0 transition-all duration-300 ease-out">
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
      <p className="text-black font-semibold md:text-[14px] text-[12px] font-orbitron line-clamp-1">
        {item.name}
      </p>
    </div>
  );
};

export default QuickGameCard;
