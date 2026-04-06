'use client';

import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback, useState } from 'react';
import { cn } from '@/app/utils/utils';
import { useIsMobile } from '@/app/components/login/useIsMobile';

const FloatingQuickMenu: React.FC = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isMobile = useIsMobile();

  const isDepositRoute =
    pathname === '/deposit' ||
    (pathname === '/user-info' && searchParams.get('tab') === 'deposit');
  const isWithdrawRoute =
    pathname === '/withdraw' ||
    (pathname === '/user-info' && searchParams.get('tab') === 'withdraw');
  const isPromotionDetailRoute = pathname.startsWith('/promotion/');
  const isAuthPage = pathname === '/login' || pathname === '/register';

  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const getHoverSrc = useCallback((src: string) => {
    const dotIndex = src.lastIndexOf('.');
    return `${src.slice(0, dotIndex)}_hover${src.slice(dotIndex)}`;
  }, []);

  if (
    isMobile &&
    (isDepositRoute ||
      isWithdrawRoute ||
      isPromotionDetailRoute ||
      isAuthPage)
  ) {
    return null;
  }

  const menuItems = [
    {
      key: 'lucky-wheel',
      src: '/asset/icons/lucky_wheel_icon.png',
      alt: 'Lucky Wheel',
      onClick: () => router.push('/lucky-wheel'),
    },
    {
      key: 'livechat',
      src: '/asset/icons/livechat_icon.png',
      alt: 'Live Chat',
      onClick: () => {
        if (typeof window !== 'undefined' && window.LiveChatWidget?.call) {
          window.LiveChatWidget.call('maximize');
        }
      },
    },
    {
      key: 'rtp',
      src: '/asset/icons/rtp_icon.png',
      alt: 'RTP Slot',
      onClick: () => router.push('/rtp-slot'),
    },
    {
      key: 'promo',
      src: '/asset/icons/promotion_icon.png',
      alt: 'Promotion',
      onClick: () => router.push('/promotion'),
    },
  ] as const;

  return (
    <div className="fixed left-3 bottom-24 z-[600]">
      <div className="relative flex flex-col items-center">
        {/* 3 nút luôn có trong DOM để transition mượt */}
        <div
          className={cn(
            'flex flex-col items-center gap-3 mb-2 origin-bottom transition-all duration-300 ease-out',
            open
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto mb-2'
              : 'opacity-0 scale-90 translate-y-3 pointer-events-none h-0 overflow-hidden m-0'
          )}
          aria-hidden={!open}
        >
          {menuItems.map((item, index) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                item.onClick();
              }}
              onMouseEnter={() => setHoveredKey(item.key)}
              onMouseLeave={() => setHoveredKey(null)}
              className="cursor-pointer focus:outline-none transition-transform duration-200 hover:scale-110 active:scale-95"
              style={{
                transitionDelay: open ? `${index * 40}ms` : '0ms',
              }}
            >
              <Image
                src={hoveredKey === item.key ? getHoverSrc(item.src) : item.src}
                alt={item.alt}
                width={83}
                height={64}
                className="w-[52px] h-[52px] md:w-[83px] md:h-[64px] object-contain"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            'cursor-pointer focus:outline-none transition-transform duration-300 ease-out',
            open && 'rotate-90'
          )}
        >
          <Image
            src={
              open
                ? '/asset/icons/close_floating_button.png'
                : '/asset/icons/floating_ button_icon.png'
            }
            alt={open ? 'Close menu' : 'Open menu'}
            width={72}
            height={72}
            className="w-[48px] h-[48px]"
            priority
          />
        </button>
      </div>
    </div>
  );
};

export default FloatingQuickMenu;

