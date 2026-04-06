'use client';

import Button from '@/app/components/Button';
import { THUMB_GAME_DEFAULT } from '@/app/utils/constants';
import Image from 'next/image';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

type Props = {
  item: any;
  onClick?: (id: any) => void;
  priority?: boolean;
  isMobile?: boolean;
};

const sanitizeImageSrc = (src?: string) => {
  if (typeof src !== 'string') return THUMB_GAME_DEFAULT;
  const trimmed = src.trim();
  return trimmed || THUMB_GAME_DEFAULT;
};

const getStableRtp = (item: any): number => {
  const base = String(item?.id ?? item?.name ?? 'slot');
  let hash = 0;
  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 31 + base.charCodeAt(i)) % 100000;
  }
  return 60 + (hash % 39); // 60 - 98
};

const getRtpFromApi = (item: any): number | null => {
  const raw =
    item?.rtp ??
    item?.rtpValue ??
    item?.rtpPercent ??
    item?.metadata?.rtp ??
    item?.metadata?.rtpValue ??
    item?.metadata?.rtpPercent;

  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return null;
  return Math.min(100, Math.max(0, parsed));
};

const getRtpFillGradient = (rtp: number): string => {
  if (rtp >= 75) {
    // 75-99% => green
    return 'linear-gradient(90deg, #22C55E 0%, #4ADE80 45%, #22C55E 100%)';
  }
  if (rtp >= 51) {
    // 51-74% => yellow
    return 'linear-gradient(90deg, #F9D452 0%, #F2E64D 45%, #F9D452 100%)';
  }
  // 30-50% (and below) => red
  return 'linear-gradient(90deg, #EF4444 0%, #F87171 45%, #EF4444 100%)';
};

export default function RTPSlotCard({
  item,
  onClick,
  priority = false,
  isMobile = false,
}: Props) {
  const t = useTranslations('slots');
  const itemImageSrc = sanitizeImageSrc(
    item.image ?? item.imageUrl ?? THUMB_GAME_DEFAULT
  );
  const [imageSrc, setImageSrc] = useState<string>(itemImageSrc);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImageSrc(itemImageSrc);
    setHasError(false);
  }, [itemImageSrc, item.id]);

  const finalImageSrc = useMemo(() => {
    if (hasError) return THUMB_GAME_DEFAULT;
    return sanitizeImageSrc(imageSrc);
  }, [hasError, imageSrc]);

  const rtpValue = useMemo(() => {
    const apiRtp = getRtpFromApi(item);
    if (apiRtp !== null) return apiRtp;
    return getStableRtp(item);
  }, [item]);
  const rtpValueRounded = useMemo(
    () => Number(rtpValue.toFixed(2)),
    [rtpValue]
  );
  const rtpFillGradient = useMemo(
    () => getRtpFillGradient(rtpValueRounded),
    [rtpValueRounded]
  );

  return (
    <div
      className={cn(
        'group relative w-full rounded-lg overflow-visible flex flex-col gap-2 cursor-pointer transition-all duration-300',
        isMobile ? 'p-2' : 'md:p-[10px] md:pb-2 p-2'
      )}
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
      onClick={() => onClick && onClick(item.id)}
    >
      <div className="relative overflow-clip w-full rounded-lg aspect-square">
        <Image
        
          src={finalImageSrc}
          alt={item.name || 'Game image'}
          fill
          sizes="(max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
          className="object-cover rounded-[8px] transition-opacity duration-300 group-hover:opacity-10"
          onError={() => {
            if (!hasError) {
              setHasError(true);
              setImageSrc(THUMB_GAME_DEFAULT);
            }
          }}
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

      <p
        className={cn(
          'text-black font-semibold font-orbitron line-clamp-1',
          isMobile ? 'text-[11px]' : 'md:text-[14px] text-[12px]'
        )}
      >
        {item.name}
      </p>

      <div className="relative h-[28px] rounded-[6px] border border-[#00A6FF] bg-[#c7ebfb] overflow-hidden">
        <div
          className="h-full transition-all duration-500 overflow-hidden rounded-[4px]"
          style={{
            width: `${rtpValueRounded}%`,
            background: rtpFillGradient,
          }}
        >
          <div className="rtp-stripes h-full w-full" />
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center font-bold text-[11px] md:text-[14px] text-white"
          style={{ textShadow: '0 1px 2px rgba(0,0,0,0.75)' }}
        >
          {rtpValueRounded.toFixed(2)}%
        </div>
      </div>
      <style jsx>{`
        .rtp-stripes {
          background-image: repeating-linear-gradient(
            30deg,
            rgba(255, 255, 255, 0.6) 0px,
            rgba(255, 255, 255, 0.6) 6px,
            rgba(255, 255, 255, 0) 6px,
            rgba(255, 255, 255, 0) 12px
          );
          background-size: 24px 24px;
          background-repeat: repeat;
          will-change: background-position;
          animation: rtpStripesMove 1.2s linear infinite;
        }

        @keyframes rtpStripesMove {
          from {
            background-position: 0 0;
          }
          to {
            background-position: -24px 0;
          }
        }
      `}</style>
    </div>
  );
}

