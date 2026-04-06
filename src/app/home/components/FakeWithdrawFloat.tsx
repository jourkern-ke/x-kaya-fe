'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const NAME_PREFIXES = [
  'ca',
  'pu',
  'ba',
  'ri',
  'wa',
  'de',
  'fa',
  'na',
  'su',
  'di',
  'he',
  'an',
  'li',
  'ke',
  'jo',
  'mi',
  'ra',
  'sa',
  'vi',
  'yo',
];

const NAME_SUFFIXES = [
  'hya',
  'tra',
  'gus',
  'zky',
  'hyu',
  'wii',
  'jar',
  'nda',
  'rya',
  'mas',
  'dra',
  'isa',
  'tan',
  'vin',
  'son',
  'lan',
  'min',
  'put',
  'rio',
  'sha',
];

const SHOW_DURATION_MS = 1800;
const NEXT_SHOW_MIN_MS = 1000;
const NEXT_SHOW_MAX_MS = 3000;

const formatIdr = (amount: number) => {
  return new Intl.NumberFormat('id-ID').format(amount);
};

const getRandomBetween = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generateFakeData = () => {
  const prefix =
    NAME_PREFIXES[Math.floor(Math.random() * NAME_PREFIXES.length)] || 'pl';
  const suffix =
    NAME_SUFFIXES[Math.floor(Math.random() * NAME_SUFFIXES.length)] || 'ayer';
  const extra =
    NAME_SUFFIXES[Math.floor(Math.random() * NAME_SUFFIXES.length)] || 'name';
  const randomName = `${prefix}${suffix}${extra}${getRandomBetween(10, 99)}`;
  const maskedPlayer = `${randomName.slice(0, 3).toLowerCase()}***${randomName
    .slice(-5)
    .toLowerCase()}`;

  // Weighted ranges:
  // - ~60%: hundreds of thousands to low millions
  // - ~32%: a few millions
  // - ~8%: tens of millions (rare)
  const roll = Math.random();
  let raw = 0;

  if (roll < 0.6) {
    raw = getRandomBetween(479_000, 4_900_000);
  } else if (roll < 0.92) {
    raw = getRandomBetween(5_000_000, 19_900_000);
  } else {
    raw = getRandomBetween(20_000_000, 149_999_000);
  }

  const amount = Math.round(raw / 1000) * 1000;

  return {
    maskedPlayer,
    amountLabel: formatIdr(amount),
  };
};

export default function FakeWithdrawFloat() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(false);
  const [content, setContent] = useState<{ maskedPlayer: string; amountLabel: string } | null>(null);

  const shouldHide = useMemo(() => {
    const isLuckyWheelRoute = pathname === '/lucky-wheel';
    const isDepositRoute =
      pathname === '/deposit' ||
      (pathname === '/user-info' && searchParams.get('tab') === 'deposit');
    const isWithdrawRoute =
      pathname === '/withdraw' ||
      (pathname === '/user-info' && searchParams.get('tab') === 'withdraw');
    const isPromotionDetailRoute = pathname.startsWith('/promotion/');
    const isAuthPage = pathname === '/login' || pathname === '/register';

    return (
      isLuckyWheelRoute ||
      isDepositRoute ||
      isWithdrawRoute ||
      isPromotionDetailRoute ||
      isAuthPage
    );
  }, [pathname, searchParams]);

  useEffect(() => {
    if (!content) {
      setContent(generateFakeData());
    }
  }, [content]);

  useEffect(() => {
    if (shouldHide) {
      setVisible(false);
      return;
    }

    let showTimer: ReturnType<typeof setTimeout> | null = null;
    let hideTimer: ReturnType<typeof setTimeout> | null = null;
    let active = true;

    const scheduleNext = (delayMs: number) => {
      showTimer = setTimeout(() => {
        if (!active) return;
        setContent(generateFakeData());
        setVisible(true);

        hideTimer = setTimeout(() => {
          if (!active) return;
          setVisible(false);
          scheduleNext(getRandomBetween(NEXT_SHOW_MIN_MS, NEXT_SHOW_MAX_MS));
        }, SHOW_DURATION_MS);
      }, delayMs);
    };

    scheduleNext(getRandomBetween(NEXT_SHOW_MIN_MS, NEXT_SHOW_MAX_MS));

    return () => {
      active = false;
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [shouldHide]);

  if (shouldHide || !content) return null;

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 top-[72px] md:left-[72px] md:translate-x-0 md:top-auto md:bottom-[136px] z-[590] transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <div className="bg-[#0095E6] text-white text-sm font-semibold px-4 py-2 rounded-[8px] shadow-lg whitespace-nowrap">
        {content.maskedPlayer} Berhasil Withdraw Rp {content.amountLabel}
      </div>
    </div>
  );
}
