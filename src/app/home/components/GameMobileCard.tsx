'use client';

import { THUMB_GAME_DEFAULT } from '@/app/utils/constants';
import Image from 'next/image';
import React, { useState, useMemo, useEffect } from 'react';

export interface GameMobileCardProps {
  item: any;
  onClick?: (id: any) => void;
  priority?: boolean;
}

const sanitizeImageSrc = (src?: string) => {
  if (typeof src !== 'string') return THUMB_GAME_DEFAULT;
  const trimmed = src.trim();
  return trimmed || THUMB_GAME_DEFAULT;
};

const GameMobileCard: React.FC<GameMobileCardProps> = ({
  item,
  onClick,
  priority = false,
}) => {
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
      className="w-full flex flex-col gap-1 rounded-[4px] p-1 cursor-pointer"
      style={{
        backgroundImage: "url('/asset/banner/banner-card-game.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      onClick={() => onClick && onClick(item.id)}>
      <div className="relative w-full aspect-square">
        <Image
          src={finalImageSrc}
          alt={item.name || 'Game image'}
          fill
          sizes="(max-width: 768px) 25vw, 20vw"
          className="object-cover w-full h-auto"
          onError={handleImageError}
          loading={priority ? undefined : 'lazy'}
          priority={priority}
          quality={70}
        />
      </div>
      <p className="text-black font-medium text-[10px] font-orbitron truncate py-0.5">
        {item.name}
      </p>
    </div>
  );
};

export default GameMobileCard;
