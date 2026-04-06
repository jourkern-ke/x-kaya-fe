'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Orbitron } from 'next/font/google';
import Image from 'next/image';
import LuckyWheelDesktopView from './components/LuckyWheelDesktopView';
import LuckyWheelMobileView from './components/LuckyWheelMobileView';
import { useLuckyWheelSpin } from './hooks/useLuckyWheelSpin';
import useLuckyWheelStatus from './hooks/useLuckyWheelStatus';
import useLuckyWheelHistory from './hooks/useLuckyWheelHistory';
import { useUserStore } from '../zustand/userStore';
import { LUCKY_WINNERS, LuckyWinner } from './shared';
import { useAuth } from '../providers/AuthProvider';
import { useRouter } from 'next/navigation';

const orbitron = Orbitron({ subsets: ['latin'], weight: ['600', '700'] });
const USERNAME_SYLLABLES = [
  'al', 'be', 'ca', 'da', 'el', 'fi', 'go', 'ha', 'io', 'ju', 'ka', 'lu',
  'mi', 'no', 'or', 'pa', 'qi', 'ra', 'so', 'ta', 'ul', 'vi', 'wo', 'xe',
];

const toRandomMaskedUser = () => {
  const part1 =
    USERNAME_SYLLABLES[Math.floor(Math.random() * USERNAME_SYLLABLES.length)] || 'a';
  const part2 =
    USERNAME_SYLLABLES[Math.floor(Math.random() * USERNAME_SYLLABLES.length)] || 'b';
  const part3 =
    USERNAME_SYLLABLES[Math.floor(Math.random() * USERNAME_SYLLABLES.length)] || 'c';
  const threeChars = `${part1}${part2}${part3}`.slice(0, 3).toLowerCase();
  return `${threeChars}******`;
};

const toNowTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());

const toNowDate = () => new Intl.DateTimeFormat('en-GB').format(new Date());

const toTickerId = () => `ticker-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
const DESKTOP_TRY_AGAIN_POPUP_SRC = 'https://cdn-du.testingsystem.xyz/asset/minigame/tryagain_popup1.png';
const DESKTOP_WIN_POPUP_SRC = 'https://cdn-du.testingsystem.xyz/asset/minigame/win_popup.png';
const POPUP_ASSET_URLS = [
  '/asset/minigame/mobile/popup_tryagain_mobile.png',
  '/asset/minigame/mobile/popup_mobile.png',
  DESKTOP_TRY_AGAIN_POPUP_SRC,
  DESKTOP_WIN_POPUP_SRC,
  '/asset/minigame/close_popup_button.png',
];
const toRewardFileName = (label?: string | null) => label?.replace(' IDR', '').trim() || '';
const isTryAgainPrize = (label?: string | null) =>
  (label || '').trim().toLowerCase() === 'try again';
const toMaskedCurrentUser = (value?: string | null) => {
  const normalized = (value || '').trim();
  if (!normalized) return 'USER******';
  if (normalized.includes('*')) return normalized;
  if (normalized.length <= 3) return `${normalized}******`;
  return `${normalized.slice(0, 3)}******`;
};
const toWinnerAmount = (label?: string | null) => {
  const normalized = (label || '').trim();
  if (!normalized) return '0 IDR';
  if (isTryAgainPrize(normalized)) return normalized;
  return normalized.includes('IDR') ? normalized : `${normalized} IDR`;
};

export default function LuckyWheelPage() {
  const { canSpin, isEligible, outcomes, refetch } = useLuckyWheelStatus();
  const { realWinners, hasRealWinners } = useLuckyWheelHistory();
  const { userInfo } = useUserStore();
  const { getBalance } = useAuth();
  const router = useRouter();
  const canSpinForCurrentUser = userInfo ? canSpin : true;
  const isEligibleForCurrentUser = userInfo ? isEligible : true;

  useEffect(() => {
    void refetch();
  }, [refetch, userInfo?.userId]);

  const handleSpinFinished = useCallback(
    (winningPrize: string) => {
      if (isTryAgainPrize(winningPrize)) return;

      void getBalance();

      const winnerLabel = toWinnerAmount(winningPrize);
      const maskedUser = toMaskedCurrentUser(
        userInfo?.screenName || userInfo?.username,
      );
      const newestWinner: LuckyWinner = {
        id: toTickerId(),
        time: toNowTime(),
        date: toNowDate(),
        user: maskedUser,
        amount: winnerLabel,
      };

      setDisplayedWinners((currentRows) => [
        newestWinner,
        ...currentRows.slice(0, 99),
      ]);
    },
    [getBalance, userInfo?.screenName, userInfo?.username],
  );

  const spinState = useLuckyWheelSpin({
    outcomes,
    canSpin: canSpinForCurrentUser,
    isEligible: isEligibleForCurrentUser,
    refetchStatus: refetch,
    onSpinFinished: handleSpinFinished,
  });
  const handleSpinWithAuthCheck = () => {
    if (!userInfo) {
      router.push('/login');
      return;
    }
    spinState.handleSpin();
  };
  const isTryAgain = spinState.selectedPrize === 'Try Again';
  const rewardFileName = toRewardFileName(spinState.selectedPrize);
  const rewardImageSrc = `/asset/minigame/reward_spin/${rewardFileName}.png`;
  const usedFakeUsersRef = useRef<Set<string>>(new Set());
  const tickerIntervalRef = useRef<number | null>(null);
  const isTickerStartedRef = useRef(false);
  const initialRealRoundRef = useRef<LuckyWinner[]>([]);
  const realRoundCursorRef = useRef(0);
  const realRoundDoneRef = useRef(false);
  const pendingNewRealQueueRef = useRef<LuckyWinner[]>([]);
  const seenRealIdsRef = useRef<Set<string>>(new Set());
  const fakeCursorRef = useRef(0);
  const getUniqueFakeUser = () => {
    let candidate = toRandomMaskedUser();
    let attempts = 0;
    while (usedFakeUsersRef.current.has(candidate) && attempts < 10) {
      candidate = toRandomMaskedUser();
      attempts += 1;
    }

    usedFakeUsersRef.current.add(candidate);
    if (usedFakeUsersRef.current.size > 300) {
      const oldest = usedFakeUsersRef.current.values().next().value;
      if (oldest) usedFakeUsersRef.current.delete(oldest);
    }

    return candidate;
  };
  const realEntries = useMemo<LuckyWinner[]>(() => {
    const isTryAgainWinner = (item: { amount: string }) =>
      item.amount.trim().toLowerCase().includes('try again');

    return (hasRealWinners ? realWinners : [])
      .filter((item) => !isTryAgainWinner(item))
      .map((item) => ({
        ...item,
        id: item.id || `real-${item.user}-${item.time}-${item.amount}`,
      }));
  }, [hasRealWinners, realWinners]);
  const fakeEntries = useMemo(() => {
    return LUCKY_WINNERS.filter(
      (item) => !item.amount.trim().toLowerCase().includes('try again'),
    );
  }, []);
  const [displayedWinners, setDisplayedWinners] = useState<LuckyWinner[]>([]);

  const toFakeTickerRow = (baseRow: LuckyWinner): LuckyWinner => ({
    ...baseRow,
    id: toTickerId(),
    user: getUniqueFakeUser(),
    time: toNowTime(),
    date: toNowDate(),
  });

  const pullNextTickerRow = (): LuckyWinner | null => {
    // Phase 1: show current real list only one full round.
    if (!realRoundDoneRef.current && initialRealRoundRef.current.length > 0) {
      const idx = realRoundCursorRef.current;
      if (idx < initialRealRoundRef.current.length) {
        const row = initialRealRoundRef.current[idx];
        realRoundCursorRef.current += 1;
        if (row.id) seenRealIdsRef.current.add(row.id);
        if (realRoundCursorRef.current >= initialRealRoundRef.current.length) {
          realRoundDoneRef.current = true;
        }
        return row;
      }
      realRoundDoneRef.current = true;
    }

    // Phase 2: after first real round, only fake...
    // ...except when there is newly arrived real data.
    const queuedReal = pendingNewRealQueueRef.current.shift();
    if (queuedReal) {
      if (queuedReal.id) seenRealIdsRef.current.add(queuedReal.id);
      return queuedReal;
    }

    if (fakeEntries.length === 0) return null;
    const fakeRow = fakeEntries[fakeCursorRef.current % fakeEntries.length];
    fakeCursorRef.current += 1;
    return toFakeTickerRow(fakeRow);
  };

  useEffect(() => {
    // Freeze the initial real round once, and start ticker once.
    if (
      initialRealRoundRef.current.length === 0 &&
      realEntries.length > 0 &&
      !isTickerStartedRef.current
    ) {
      initialRealRoundRef.current = realEntries;
    }

    if (isTickerStartedRef.current) return;
    if (fakeEntries.length === 0 && initialRealRoundRef.current.length === 0) {
      return;
    }

    isTickerStartedRef.current = true;
    const initialRows = 8;
    const seedRows: LuckyWinner[] = [];
    for (let i = 0; i < initialRows; i += 1) {
      const next = pullNextTickerRow();
      if (!next) break;
      seedRows.push(next);
    }

    setDisplayedWinners(seedRows);

    tickerIntervalRef.current = window.setInterval(() => {
      const nextRow = pullNextTickerRow();
      if (!nextRow) return;

      setDisplayedWinners((currentRows) => {
        if (currentRows.length === 0) return [nextRow];
        return [nextRow, ...currentRows.slice(0, 99)];
      });
    }, 2000);
  }, [fakeEntries, realEntries]);

  useEffect(() => {
    return () => {
      if (tickerIntervalRef.current) {
        window.clearInterval(tickerIntervalRef.current);
      }
      tickerIntervalRef.current = null;
    };
  }, []);

  useEffect(() => {
    // After first real round, enqueue only truly new real rows.
    if (!realRoundDoneRef.current) return;
    if (realEntries.length === 0) return;

    const queuedIds = new Set(
      pendingNewRealQueueRef.current.map((item) => item.id).filter(Boolean),
    );

    for (const row of realEntries) {
      if (!row.id) continue;
      if (seenRealIdsRef.current.has(row.id)) continue;
      if (queuedIds.has(row.id)) continue;
      pendingNewRealQueueRef.current.push(row);
    }
  }, [realEntries]);

  useEffect(() => {
    const preload = (src: string) => {
      const image = new window.Image();
      image.decoding = 'async';
      image.src = src;
    };

    POPUP_ASSET_URLS.forEach(preload);
  }, []);

  useEffect(() => {
    if (!outcomes || outcomes.length === 0) return;

    for (const outcome of outcomes) {
      const label = outcome.label?.trim().toLowerCase();
      if (!label || label === 'try again') continue;

      const fileName = toRewardFileName(outcome.label ?? undefined);
      if (!fileName) continue;
      const image = new window.Image();
      image.decoding = 'async';
      image.src = `/asset/minigame/reward_spin/${fileName}.png`;
    }
  }, [outcomes]);

  return (
    <div className="min-h-screen pt-[72px] md:pt-[106px] bg-[#111111] overflow-x-hidden">
      <LuckyWheelMobileView
        {...spinState}
        handleSpin={handleSpinWithAuthCheck}
        winners={displayedWinners}
        orbitronClassName={orbitron.className}
      />
      <LuckyWheelDesktopView
        {...spinState}
        handleSpin={handleSpinWithAuthCheck}
        winners={displayedWinners}
        orbitronClassName={orbitron.className}
      />

      {spinState.isResultPopupOpen && spinState.selectedPrize && (
        <div
          className="fixed inset-0 z-[900] bg-black/65"
          onClick={spinState.closeResultPopup}
        >
          <div
            className="relative h-full w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:hidden absolute inset-0 flex items-center justify-center p-3">
              <div className="relative w-[min(94vw,94vh)] aspect-square">
                <Image
                  src={
                    isTryAgain
                      ? '/asset/minigame/mobile/popup_tryagain_mobile.png'
                      : '/asset/minigame/mobile/popup_mobile.png'
                  }
                  alt={isTryAgain ? 'Try again' : 'Winner'}
                  fill
                  className="object-contain scale-[1.9]"
                  priority
                />
                {!isTryAgain && (
                  <Image
                    src={rewardImageSrc}
                    alt={spinState.selectedPrize || 'Reward'}
                    width={261}
                    height={45}
                    className="absolute left-1/2 top-[49.5%] -translate-x-1/2 -translate-y-1/2 h-auto w-[34%] max-w-[240px] object-contain"
                    priority
                  />
                )}
                <button
                  type="button"
                  onClick={spinState.closeResultPopup}
                  className="group absolute left-1/2 top-[67%] -translate-x-1/2 cursor-pointer transition-transform duration-200 active:scale-[0.98]"
                  aria-label="Close result popup"
                >
                  <Image
                    src="/asset/minigame/close_popup_button.png"
                    alt="Close popup"
                    width={230}
                    height={62}
                    className="h-auto w-[38vw] max-w-[190px] transition-[filter] duration-200 group-hover:drop-shadow-[0_0_14px_rgba(255,214,95,0.95)]"
                    priority
                  />
                </button>
              </div>
            </div>
            <Image
              src={
                isTryAgain
                  ? DESKTOP_TRY_AGAIN_POPUP_SRC
                  : DESKTOP_WIN_POPUP_SRC
              }
              alt={isTryAgain ? 'Try again' : 'Winner'}
              fill
              className="hidden md:block object-cover w-full h-full"
              priority  
            />

            {!isTryAgain && (
              <Image
                src={rewardImageSrc}
                alt={spinState.selectedPrize || 'Reward'}
                width={261}
                height={45}
                className="hidden md:block absolute left-1/2 top-[49.5%] sm:top-[50%] md:top-[49.2%] lg:top-[49%] 2xl:top-[48.5%] -translate-x-1/2 -translate-y-1/2 h-auto w-[clamp(150px,35vw,261px)] sm:w-[clamp(190px,46vw,261px)] md:w-[clamp(180px,22vw,210px)] min-[1920px]:!w-[230px] min-[1920px]:!top-[49%] object-contain"
                priority
              />
            )}

            <button
              type="button"
              onClick={spinState.closeResultPopup}
              className="group hidden md:block absolute left-1/2 top-[64%] 2xl:top-[65%] -translate-x-1/2 cursor-pointer transition-transform duration-200 hover:scale-105"
              aria-label="Close result popup"
            >
              <Image
                src="/asset/minigame/close_popup_button.png"
                alt="Close popup"
                width={230}
                height={62}
                className="h-auto w-[clamp(120px,34vw,160px)] sm:w-[clamp(140px,28vw,190px)] md:w-[clamp(170px,24vw,230px)] min-[1920px]:!w-[300px] transition-[filter] duration-200 group-hover:drop-shadow-[0_0_14px_rgba(255,214,95,0.95)]"
                priority
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
