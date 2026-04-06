'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { LuckyWinner, SPIN_DURATION_MS, WHEEL_CENTER_X_PERCENT, WHEEL_CENTER_Y_PERCENT, FRAME_BORDER_GRADIENT } from '../shared';
import type { LuckyWheelSpinState } from '../hooks/useLuckyWheelSpin';

type LuckyWheelMobileViewProps = LuckyWheelSpinState & {
  orbitronClassName: string;
  winners: LuckyWinner[];
};

const MOBILE_WHEEL_CENTER_Y_PERCENT = 45;

export default function LuckyWheelMobileView({
  isSpinning,
  isSpinDisabled,
  currentRotation,
  selectedPrize,
  arrowPhase,
  handleSpin,
  orbitronClassName,
  winners,
}: LuckyWheelMobileViewProps) {
  const t = useTranslations('luckyWheel');
  const router = useRouter();
  const wheelContainerRef = useRef<HTMLDivElement | null>(null);
  const [isWheelVisible, setIsWheelVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const shouldRunIdleSpin =
    !isSpinning && isWheelVisible && isTabVisible && !prefersReducedMotion;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateReducedMotion = () => setPrefersReducedMotion(mediaQuery.matches);
    updateReducedMotion();
    mediaQuery.addEventListener('change', updateReducedMotion);
    return () => {
      mediaQuery.removeEventListener('change', updateReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const updateVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const node = wheelContainerRef.current;
    if (!node || typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsWheelVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, []);

  const handleSpinClick = () => {
    if (isSpinning) return;
    if (isSpinDisabled) {
      router.push('/deposit');
      return;
    }
    handleSpin();
  };

  return (
    <div className="md:hidden">
      <div
        className="relative w-full aspect-[750/1204] bg-top bg-cover bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('/asset/minigame/mobile/bg_spin_mobile.png')" }}
      >
        <div
          ref={wheelContainerRef}
          className="absolute w-[clamp(300px,94vw,520px)] h-[clamp(300px,94vw,520px)]"
          style={{
            left: `${WHEEL_CENTER_X_PERCENT}%`,
            top: `${MOBILE_WHEEL_CENTER_Y_PERCENT}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Image
            src="https://cdn-du.testingsystem.xyz/asset/minigame/border_bg_wheel.png"
            alt="Wheel frame"
            fill
            className="object-contain pointer-events-none select-none wheel-frame-glow"
            priority
          />
          <div
            className="pointer-events-none absolute inset-[2.2%] rounded-full wheel-frame-aura"
            aria-hidden
          />
          <div
            className={`absolute inset-[6%] rounded-full ${shouldRunIdleSpin ? 'wheel-idle-spin' : ''}`}
            style={{
              transform: `rotate(${currentRotation}deg)`,
              transformOrigin: '50% 50%',
              transition: isSpinning
                ? `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.12, 0.82, 0.14, 1)`
                : 'none',
              willChange: 'transform',
            }}
          >
            <Image
              src="https://cdn-du.testingsystem.xyz/asset/minigame/items_wheel.png"
              alt="Wheel items"
              fill
              className="object-cover pointer-events-none select-none p-2"
              priority
            />
          </div>

          <div className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 w-[34%] aspect-square">
            <button
              type="button"
              onClick={handleSpinClick}
              aria-label="Spin wheel"
              className="group absolute inset-0 translate-y-[8%] rounded-full cursor-pointer"
            >
              <Image
                src="/asset/minigame/spin_active_button.png"
                alt="Spin"
                fill
                className={`object-cover scale-125 transition-[filter,transform,opacity] duration-200 ease-out ${
                  isSpinDisabled
                    ? 'opacity-95 grayscale saturate-0 brightness-75'
                    : 'group-hover:brightness-110 group-hover:drop-shadow-[0_0_14px_rgba(253,220,19,0.9)]'
                }`}
                priority
              />
            </button>
            <Image
              src="/asset/minigame/border_spin_button.png"
              alt="Spin button border"
              fill
              className="object-contain pointer-events-none select-none"
              priority
            />
          </div>

          <div
            className={`pointer-events-none absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 w-[50%] flex items-center justify-between transition-opacity duration-250 ease-out ${
              isSpinDisabled ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <Image
              src="/asset/minigame/arrow-right.png"
              alt="Arrow left"
              width={74}
              height={48}
              className={`h-auto w-[clamp(20px,5vw,32px)] transition-transform duration-400 ease-in-out ${
                arrowPhase ? 'translate-x-[20px]' : 'translate-x-[12px]'
              }`}
              priority
            />
            <Image
              src="/asset/minigame/arrow-left.png"
              alt="Arrow right"
              width={74}
              height={48}
              className={`h-auto w-[clamp(20px,5vw,32px)] transition-transform duration-400 ease-in-out ${
                arrowPhase ? 'translate-x-[-20px]' : 'translate-x-[-12px]'
              }`}
              priority
            />
          </div>
        </div>
        <div className="sr-only" aria-live="polite">
          {selectedPrize ? `Selected prize: ${selectedPrize}` : ''}
        </div>
      </div>

      <section
        className="relative w-full aspect-[375/656] px-3 py-20 bg-top bg-cover bg-no-repeat overflow-visible"
        style={{ backgroundImage: "url('/asset/minigame/mobile/bg_term_mobile.png')" }}
      >
        <div className="w-full grid grid-cols-1 gap-10">
          <div
            className="rounded-[28px] shadow-[0_0_24px_rgba(240,180,58,0.16)]"
            style={{ background: FRAME_BORDER_GRADIENT, padding: '0 6px 2px' }}
          >
            <div className="relative rounded-t-[28px] rounded-b-[22px] bg-[#0E0F12]/90 p-3 pt-14">
              <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10 w-[102%] flex justify-center">
                <Image
                  src="https://cdn-du.testingsystem.xyz/asset/minigame/lucky_winner.png"
                  alt="Lucky winners"
                  width={1648}
                  height={618}
                  className="h-auto w-[118%] max-w-none"
                  priority
                />
              </div>

              <div className="lux-scrollbar max-h-[360px] pt-2 overflow-y-auto pr-1">
                <div className="space-y-2">
                  {winners.map((item, idx) => (
                    <div
                      key={item.id || `${item.user}-${idx}`}
                      className={`winner-card rounded-2xl bg-[#111317] border border-[#2B2D33] px-3 py-2.5 flex items-center gap-2.5 transition-all duration-300 hover:border-[#F0B43A]/60 ${
                        idx === 0 ? 'winner-new' : ''
                      }`}
                    >
                      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 shrink-0">
                          <p className="text-[#FFF29C] text-xs font-semibold leading-tight">
                            {item.time}
                          </p>
                          <p className="text-[#8A8E99] text-[10px] leading-tight">
                            {item.date}
                          </p>
                        </div>
                        <p
                          className={`${orbitronClassName} text-white text-sm font-semibold tracking-wide truncate`}
                        >
                          {item.user}
                        </p>
                      </div>
                      <div className="relative shrink-0 w-[118px] aspect-[195/58]">
                        <Image
                          src="/asset/minigame/mini_lable_money.png"
                          alt="Amount label"
                          fill
                          className="object-contain pointer-events-none select-none"
                        />
                        <span
                          className={`${orbitronClassName} absolute inset-0 flex items-center justify-end pr-3 text-[#ECD06F] text-[10px] font-extrabold tracking-[0.03em]`}
                        >
                          {item.amount}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-[28px] shadow-[0_0_24px_rgba(240,180,58,0.16)]"
            style={{ background: FRAME_BORDER_GRADIENT, padding: '2px 6px 2px' }}
          >
            <div className="relative rounded-t-[28px] rounded-b-[22px] bg-[#0E0F12]/90 p-3 pt-12">
              <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10 w-full flex justify-center">
                <Image
                  src="/asset/minigame/TERMS_CONDITIONS.png"
                  alt="Syarat dan ketentuan"
                  width={786}
                  height={164}
                  className="h-auto w-[min(100%,280px)]"
                  priority
                />
              </div>

              <div className="lux-scrollbar max-h-[420px] overflow-y-auto pr-1 text-[#E7E9ED] text-sm leading-relaxed space-y-4">
                <ul className="list-disc pl-5 space-y-2 marker:text-[#fff]">
                  <li>{t('terms.rule1')}</li>
                  <li>{t('terms.rule2')}</li>
                  <li>{t('terms.rule3')}</li>
                  <li>{t('terms.rule4')}</li>
                  <li>{t('terms.rule5')}</li>
                </ul>
                <div className="space-y-3">
                  <h4 className="text-[#FFD36B] font-bold text-sm">{t('terms.winSectionTitle')}</h4>
                  <ul className="list-disc pl-5 space-y-2 marker:text-[#fff]">
                    <li>{t('terms.winRule1')}</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[#FFD36B] font-bold text-sm">{t('terms.example1Title')}</h4>
                  <p>{t('terms.example1Line1')}</p>
                  <p>{t('terms.example1Line2')}</p>
                  <p>{t('terms.example1Line3')}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[#FFD36B] font-bold text-sm">{t('terms.example2Title')}</h4>
                  <p>{t('terms.example2Line1')}</p>
                  <p>{t('terms.example2Line2')}</p>
                  <p>{t('terms.example2Line3')}</p>
                  <ul className="list-disc pl-5 space-y-2 marker:text-[#fff]">
                    <li>{t('terms.example2Bullet1')}</li>
                    <li>{t('terms.example2Bullet2')}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .lux-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #e2ab39 #101217;
        }
        .lux-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .lux-scrollbar::-webkit-scrollbar-track {
          background: #101217;
          border-radius: 999px;
        }
        .lux-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ffd36b, #d7961c);
          border-radius: 999px;
          border: 1px solid rgba(0, 0, 0, 0.25);
        }
        .wheel-frame-glow {
          animation: wheelGlowPulse 0.75s ease-in-out infinite;
          will-change: filter;
        }
        .wheel-frame-aura {
          animation: wheelAuraPulse 0.75s ease-in-out infinite;
          will-change: box-shadow, opacity;
        }
        .winner-new {
          animation: winnerPushIn 280ms ease-out;
        }
        .wheel-idle-spin {
          animation: wheelIdleSpin 40s linear infinite;
          will-change: transform;
        }
        @keyframes wheelIdleSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes wheelGlowPulse {
          0%,
          100% {
            filter: drop-shadow(0 0 8px rgba(255, 214, 95, 0.52))
              drop-shadow(0 0 18px rgba(255, 214, 95, 0.36));
          }
          50% {
            filter: drop-shadow(0 0 16px rgba(255, 214, 95, 0.95))
              drop-shadow(0 0 36px rgba(255, 214, 95, 0.74));
          }
        }
        @keyframes wheelAuraPulse {
          0%,
          100% {
            opacity: 0.6;
            box-shadow:
              0 0 12px rgba(255, 214, 95, 0.52),
              0 0 24px rgba(255, 214, 95, 0.36),
              inset 0 0 8px rgba(255, 214, 95, 0.2);
          }
          50% {
            opacity: 1;
            box-shadow:
              0 0 22px rgba(255, 214, 95, 0.95),
              0 0 48px rgba(255, 214, 95, 0.7),
              inset 0 0 14px rgba(255, 214, 95, 0.3);
          }
        }
        @keyframes winnerPushIn {
          0% {
            opacity: 0.82;
            transform: translateY(-8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .wheel-frame-glow,
          .wheel-frame-aura,
          .wheel-idle-spin,
          .winner-new {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
