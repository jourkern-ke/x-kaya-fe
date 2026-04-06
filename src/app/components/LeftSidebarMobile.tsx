'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useRef, useEffect } from 'react';
import { menus } from '../utils/menu';
import { useTranslations } from 'next-intl';
import { cn } from '../utils/utils';
import { usePathname } from 'next/navigation';
import useLaunchGame from '../hooks/useLaunchGame';
import { GAME_PROVIDER_ID } from '../utils/constants';
import { useFishingProviderStore } from '../zustand/fishingProviderStore';
import { useSlotsProviderStore } from '../zustand/slotsProviderStore';
import { useLoadingModalStore } from '../zustand/loadingModalStore';

export default function LeftSidebarMobile() {
  const t = useTranslations('Header');
  const tSetting = useTranslations('setting');

  const pathname = usePathname();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { launchGame: launchGameLottery } = useLaunchGame();
  const { setIsFromMenuParent, setProvider: setProviderFishing } =
    useFishingProviderStore();
  const {
    setIsFromMenuParent: setIsFromMenuParentSlots,
    setProvider: setProviderSlot,
  } = useSlotsProviderStore();
  const { setting } = useLoadingModalStore();

  const sideMenus = useMemo(() => {
    const menuOrder = [
      'slots',
      'fishing',
      'sport',
      'live-casino',
      'cock-fight',
      'quick-game',
      'lottery',
    ];

    const orderedMenus = menuOrder
      .map((key) => menus.find((menu) => menu.key === key))
      .filter((menu): menu is (typeof menus)[number] => Boolean(menu));

    return [
      {
        key: 'home',
        label: 'Top Game',
        icon: '/asset/icons/fire_active.png',
        iconHover: '/asset/icons/fire_active.png',
      },
      ...orderedMenus,
    ];
  }, []);

  useEffect(() => {
    const SCROLL_KEY = 'leftSidebarScrollPosition';

    const restoreScrollPosition = () => {
      if (scrollContainerRef.current) {
        const savedPosition = sessionStorage.getItem(SCROLL_KEY);
        if (savedPosition) {
          scrollContainerRef.current.scrollLeft = parseInt(savedPosition, 10);
        }
      }
    };

    // const saveScrollPosition = () => {
    //   if (scrollContainerRef.current) {
    //     sessionStorage.setItem(SCROLL_KEY, scrollContainerRef.current.scrollLeft.toString());
    //   }
    // };

    restoreScrollPosition();

    const scrollElement = scrollContainerRef.current;
    if (scrollElement) {
      const handleScroll = () => {
        sessionStorage.setItem(SCROLL_KEY, scrollElement.scrollLeft.toString());
      };

      scrollElement.addEventListener('scroll', handleScroll);

      return () => {
        scrollElement.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);

  return (
    <div className="md:hidden flex self-stretch sticky top-[-1px] left-0 z-[10]">
      <div
        ref={scrollContainerRef}
        className="flex flex-row bg-[#fff] gap-3 h-[89px] w-full overflow-x-auto no-scrollbar p-3 pr-0">
        {sideMenus.map((m: any, index) => {
          const active =
            (m.key === 'sport' && pathname === '/sport') ||
            (m.key === 'fishing' && pathname.includes('/fishing')) ||
            (m.key === 'slots' && pathname.includes('/slots')) ||
            (m.key === 'lottery' && pathname === '/lottery') ||
            (m.key === 'cock-fight' && pathname === '/cock-fight') ||
            (m.key === 'quick-game' && pathname === '/quick-game') ||
            (m.key === 'live-casino' && pathname === '/live-casino') ||
            (m.key === 'home' && pathname === '/home');

          const isMaintenance = setting?.menu?.find(
            (f) => f?.key === m.key
          )?.isMaintenance;

          return (
            <div
              className={cn(
                'flex flex-col cursor-pointer relative',
                index === sideMenus.length - 1 ? 'mr-3' : ''
              )}
              key={m.key}>
              {isMaintenance && (
                <span className="absolute px-1 text-center max-h-[14px] -top-3 -translate-x-1/2 left-1/2 font-medium text-[10px] bg-[#6A6351] rounded-tl-[6px] rounded-br-[6px] opacity-100!">
                  {tSetting('maintenance')}
                </span>
              )}

              <Link
                key={m.key}
                href={'inActive' in m && m.inActive ? '#' : `/${m.key}`}
                className={cn(
                  'w-[65px] h-[65px] flex flex-col gap-1 justify-center items-center rounded-lg',
                  'inActive' in m && m.inActive
                    ? 'opacity-20 cursor-not-allowed'
                    : 'cursor-pointer',
                  active && !isMaintenance
                    ? 'active-gradient-gold border-[#0095E6] border font-semibold'
                    : 'text-black',
                  {
                    ' border-none bg-transparent! opacity-20 cursor-not-allowed':
                      isMaintenance,
                  }
                )}
                style={
                  active && !isMaintenance
                    ? { boxShadow: '0px 0px 8px 0px #88D3FC' }
                    : undefined
                }
                onClick={
                  ('inActive' in m && m.inActive) || isMaintenance
                    ? (e) => e.preventDefault()
                    : (e) => {
                        if (m.providerId === GAME_PROVIDER_ID.cockfight) {
                          e.preventDefault();
                          launchGameLottery(m.providerId as string);
                        }

                        if (m.key === 'fishing' && m.subMenu) {
                          setIsFromMenuParent(true);
                          setProviderFishing(m.subMenu[0]);
                        }
                        if (m.key === 'slots' && m.subMenu) {
                          setIsFromMenuParentSlots(true);
                          setProviderSlot(m.subMenu[0]);
                        }
                      }
                }>
                <Image
                  src={active ? (m.iconHover ?? m.icon) : m.icon}
                  alt={m.key}
                  width={40}
                  height={40}
                  className={cn('act flex-shrink-0', {
                    'grayscale opacity-60': !active,
                  })}
                />
                <span
                  className="text-[10px] text-center"
                  style={
                    active && !isMaintenance
                      ? { textShadow: '0px 0px 8px 0px #88D3FC' }
                      : undefined
                  }>
                  {t(m.key)}
                </span>
              </Link>
              {!active && (
                <div
                  className="w-full h-[1px]"
                  style={{
                    background: active
                      ? '#0095E6'
                      : 'linear-gradient(270deg, #FFEF9110 0%, #0095E6 50%, #FFEF9110 100%)',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
