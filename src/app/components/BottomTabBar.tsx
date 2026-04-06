'use client';

import { useBottomTabStore } from '../zustand/bottomTabStore';
import { cn } from '../utils/utils';
import { bottomSheetTransactionStore } from '../zustand/bottomSheetTransactionStore';
import { bottomSheetSupportStore } from '../zustand/bottomSheetSupportStore';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { bottomSheetLanguageStore } from '../zustand/bottomSheetLanguageStore';
import { useTranslations } from 'next-intl';

const tabs = [
  {
    key: 'home',
    label: 'bottomTabs.home',
    href: '/home',
    icon_active: '/asset/bottom_tabs/home_active.png',
  },
  {
    key: 'jackpot',
    label: 'bottomTabs.jackpot',
    href: '/jackpot',
    icon_active: '/asset/bottom_tabs/slots_active.png',
  },
  {
    key: 'sport',
    label: 'bottomTabs.sport',
    href: '/top_sport',
    icon_active: '/asset/bottom_tabs/sports_active.png',
  },
  {
    key: 'promotions',
    label: 'bottomTabs.promotions',
    href: '/promotion',
    icon_active: '/asset/bottom_tabs/promotion_active.png',
  },
  {
    key: 'account',
    label: 'bottomTabs.account',
    href: '/account',
    icon_active:
      '/asset/bottom_tabs/account_active.png',
  },
];

const NAV_HEIGHT = 70;
const NOTCH_TOP = 20;
const NOTCH_DEPTH = 29;
const NOTCH_RADIUS = 27;
const NOTCH_SMOOTH = 20;
const FLOATING_SIZE = 49;

const clampNotchCenter = (containerWidth: number, center: number) => {
  const minCenter = NOTCH_RADIUS + NOTCH_SMOOTH;
  const maxCenter = containerWidth - NOTCH_RADIUS - NOTCH_SMOOTH;
  return Math.min(maxCenter, Math.max(minCenter, center));
};

const getTabCenter = (containerWidth: number, index: number) =>
  clampNotchCenter(containerWidth, (containerWidth / tabs.length) * (index + 0.5));

const buildNavPath = (containerWidth: number, center: number) => {
  const clampedCenter = clampNotchCenter(containerWidth, center);

  return `
    M0,${NOTCH_TOP}
    L${clampedCenter - NOTCH_RADIUS - NOTCH_SMOOTH},${NOTCH_TOP}
    C${clampedCenter - NOTCH_RADIUS},${NOTCH_TOP}
    ${clampedCenter - NOTCH_RADIUS},${NOTCH_TOP + NOTCH_DEPTH}
    ${clampedCenter},${NOTCH_TOP + NOTCH_DEPTH}
    C${clampedCenter + NOTCH_RADIUS},${NOTCH_TOP + NOTCH_DEPTH}
    ${clampedCenter + NOTCH_RADIUS},${NOTCH_TOP}
    ${clampedCenter + NOTCH_RADIUS + NOTCH_SMOOTH},${NOTCH_TOP}
    L${containerWidth},${NOTCH_TOP}
    L${containerWidth},${NAV_HEIGHT}
    L0,${NAV_HEIGHT}
    Z
  `;
};

export default function BottomTabBar() {
  const t = useTranslations();
  const { selected, setSelected } = useBottomTabStore();
  const router = useRouter();
  const pathname = usePathname();

  const {
    setShowModal: setShowModalTransaction,
    showModal: showModalTransaction,
  } = bottomSheetTransactionStore();
  const { setShowModal: setShowModalSupport, showModal: showModalSupport } =
    bottomSheetSupportStore();
  const { setShowModal: setShowModalLanguage } = bottomSheetLanguageStore();
  const navRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const currentCenterRef = useRef(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [targetCenter, setTargetCenter] = useState(0);
  const [currentCenter, setCurrentCenter] = useState(0);

  const activeIndex = useMemo(
    () => Math.max(0, tabs.findIndex((tab) => tab.key === selected)),
    [selected]
  );
  const activeTab = tabs[activeIndex] ?? tabs[0];

  const checkPath = () => {
    switch (pathname) {
      case '/home':
      case '/sport':
      case '/fishing':
      case '/slots':
      case '/lottery':
      case '/cock-fight':
      case '/quick-game':
      case '/live-casino':
        setSelected('home');
        break;
      case '/promotion':
        setSelected('promotions');
        break;
      case '/account':
        setSelected('account');
        break;
      case '/jackpot':
        setSelected('jackpot');
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (!showModalTransaction && !showModalSupport) {
      checkPath();
    }
  }, [showModalTransaction, showModalSupport]);

  useEffect(() => {
    checkPath();
  }, [pathname]);

  useEffect(() => {
    const updateLayout = () => {
      const width = navRef.current?.offsetWidth ?? 0;
      if (!width) return;

      setContainerWidth(width);
      const center = getTabCenter(width, activeIndex);
      setTargetCenter(center);
      setCurrentCenter((prev) => {
        const next = prev === 0 ? center : prev;
        currentCenterRef.current = next;
        return next;
      });
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [activeIndex]);

  useEffect(() => {
    if (!containerWidth) return;
    setTargetCenter(getTabCenter(containerWidth, activeIndex));
  }, [containerWidth, activeIndex]);

  useEffect(() => {
    if (!containerWidth) return;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
    }

    const animate = () => {
      const next = currentCenterRef.current + (targetCenter - currentCenterRef.current) * 0.28;
      const done = Math.abs(next - targetCenter) < 0.35;
      const value = done ? targetCenter : next;

      currentCenterRef.current = value;
      setCurrentCenter(value);

      if (!done) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [targetCenter, containerWidth]);

  const navPath = useMemo(() => {
    if (!containerWidth) return '';
    return buildNavPath(containerWidth, currentCenter || targetCenter);
  }, [containerWidth, currentCenter, targetCenter]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-500 md:hidden">
      <div className="mx-auto max-w-screen-sm">
        <div ref={navRef} className="relative h-[86px]">
          <svg
            className="absolute inset-0 w-full h-full z-10"
            viewBox={`0 0 ${Math.max(1, containerWidth)} ${NAV_HEIGHT}`}
            preserveAspectRatio="none"
            style={{ filter: 'drop-shadow(0px 0px 14px #0095E680)' }}
          >
            <defs>
              <linearGradient
                id="bottomTabNotchStroke"
                x1="0"
                y1={String(NOTCH_TOP)}
                x2="0"
                y2={String(NOTCH_TOP + NOTCH_DEPTH)}
                gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#B8E4F4" />
                <stop offset="100%" stopColor="#0095E6" />
              </linearGradient>
            </defs>
            <path
              d={navPath}
              fill="#F3F4F6"
              stroke="url(#bottomTabNotchStroke)"
              strokeWidth="1.2"
            />
          </svg>

          <div className="absolute inset-0 z-20 flex">
            {tabs.map((tab) => {
              const isActive = selected === tab.key;
              return (
                <button
              key={tab.key}
              onClick={() => {
                setShowModalTransaction(false);
                setShowModalSupport(false);
                setShowModalLanguage(false);
                setSelected(tab.key as any);
                if (tab.key === 'transactions') {
                  setShowModalTransaction(true);
                } else if (tab.key === 'support') {
                  setShowModalSupport(true);
                } else {
                  router.push(tab.href);
                }
              }}
              className={cn(
                'flex flex-col items-center justify-end w-full h-full pt-5 pb-2'
              )}>
              {!isActive ? (
                <img
                  src={tab.icon_active}
                  alt={tab.label}
                  className="w-[32px] h-[32px] object-contain grayscale mb-[3px]"
                />
              ) : (
                <div className="w-[32px] h-[32px] mb-[3px]" />
              )}
              <span
                className={cn('text-[12px] text-[#0D0D0D] font-normal leading-none', {
                  'text-[#0095E6]': isActive,
                })}>
                {t(tab.label)}
              </span>
                </button>
              );
            })}
          </div>

          {containerWidth > 0 && (
            <div
              className="absolute z-30 top-[10px] w-[48px] h-[48px] rounded-full border-[2px] border-[#2DAAE1] bg-white flex items-center justify-center pointer-events-none shadow-[0_0_10px_0_#0095E680]"
              style={{
                transform: `translateX(${currentCenter - FLOATING_SIZE / 2}px)`,
              }}
            >
              <img
                src={activeTab.icon_active}
                alt={activeTab.label}
                className="w-[34px] h-[34px] object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
