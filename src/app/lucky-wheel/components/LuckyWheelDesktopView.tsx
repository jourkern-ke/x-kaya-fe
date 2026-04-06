'use client';

import { useEffect, useRef, useState } from 'react';
import Footer from '@/app/components/Footer';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { LuckyWinner, SPIN_DURATION_MS, WHEEL_CENTER_X_PERCENT, WHEEL_CENTER_Y_PERCENT, FRAME_BORDER_GRADIENT } from '../shared';
import type { LuckyWheelSpinState } from '../hooks/useLuckyWheelSpin';

type LuckyWheelDesktopViewProps = LuckyWheelSpinState & {
  orbitronClassName: string;
  winners: LuckyWinner[];
};

export default function LuckyWheelDesktopView({
  isSpinning,
  isSpinDisabled,
  currentRotation,
  selectedPrize,
  arrowPhase,
  handleSpin,
  orbitronClassName,
  winners,
}: LuckyWheelDesktopViewProps) {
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
      router.push('/user-info?tab=deposit');
      return;
    }
    handleSpin();
  };

  return (
    <div className="hidden md:block">
      <div
        className="relative h-[clamp(560px,46vw,800px)] xl:h-[calc(100vh-106px)] bg-center bg-cover bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('https://cdn-du.testingsystem.xyz/asset/minigame/banner_spin.png')" }}
      >
        <div
          ref={wheelContainerRef}
          className="absolute w-[clamp(260px,48vw,520px)] h-[clamp(260px,48vw,520px)] min-[1440px]:!w-[550px] min-[1440px]:!h-[550px] min-[1920px]:!top-[47%] min-[1920px]:!w-[860px] min-[1920px]:!h-[860px]"
          style={{
            left: `${WHEEL_CENTER_X_PERCENT}%`,
            top: `${WHEEL_CENTER_Y_PERCENT}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Image
            src="https://cdn-du.testingsystem.xyz/asset/minigame/border_bg_wheel.png"
            alt="Wheel frame"
            fill
            className="object-cover pointer-events-none select-none wheel-frame-glow"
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
              className="object-cover pointer-events-none select-none p-2.5"
              priority
            />
          </div>

          <div className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 w-[34%] aspect-square">
            <button
              type="button"
              onClick={handleSpinClick}
              aria-label="Spin wheel"
              className="group absolute inset-0 translate-y-[8%] translate-x-[0.5%] rounded-full cursor-pointer"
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
              className={`h-auto w-[clamp(26px,4vw,52px)] transition-transform duration-400 ease-in-out ${
                arrowPhase ? 'translate-x-[30px]' : 'translate-x-[20px]'
              }`}
              priority
            />
            <Image
              src="/asset/minigame/arrow-left.png"
              alt="Arrow right"
              width={74}
              height={48}
              className={`h-auto w-[clamp(26px,4vw,52px)] transition-transform duration-400 ease-in-out ${
                arrowPhase ? 'translate-x-[-30px]' : 'translate-x-[-20px]'
              }`}
              priority
            />
          </div>
        </div>
        <Image
          src="/asset/minigame/title_minigame.png"
          alt="Lucky wheel title"
          width={1587}
          height={305}
          priority
          className="absolute left-1/2 -translate-x-1/2 w-[clamp(200px,45vw,860px)] top-8 min-[1920px]:!top-12 max-w-[700px] min-[1920px]:max-w-[860px] h-auto pointer-events-none select-none"
        />
        <div className="sr-only" aria-live="polite">
          {selectedPrize ? `Selected prize: ${selectedPrize}` : ''}
        </div>
      </div>

      <section
        className="relative h-[calc(100vh-106px)] px-[clamp(10px,3vw,24px)] bg-center bg-cover bg-no-repeat overflow-hidden flex items-center justify-center"
        style={{ backgroundImage: "url('https://cdn-du.testingsystem.xyz/asset/minigame/background_winboard.png')" }}
      >
        <div className="w-full max-w-[min(96vw,1400px)] xl:max-w-[1200px] 2xl:max-w-[1400px] grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-[clamp(10px,3vw,24px)] md:gap-15">
          <div
            className="rounded-[32px] shadow-[0_0_30px_rgba(240,180,58,0.18)]"
            style={{ background: FRAME_BORDER_GRADIENT, padding: '0 6px 2px' }}
          >
            <div className="relative rounded-t-[32px] rounded-b-[26px] bg-[#0E0F12]/90 p-[clamp(10px,3vw,16px)] pt-[clamp(56px,16vw,84px)] md:pt-32 h-full xl:pt-24">
              <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10 w-full flex justify-center">
                <Image
                  src="https://cdn-du.testingsystem.xyz/asset/minigame/lucky_winner.png"
                  alt="Lucky winners"
                  width={1648}
                  height={618}
                  className="h-auto w-[112%] md:w-[122%] min-[1920px]:w-[138%] max-w-none"
                  priority
                />
              </div>

              <div className="lux-scrollbar max-h-[clamp(260px,52vh,620px)] min-[1920px]:max-h-[clamp(520px,68vh,784px)] overflow-y-auto pr-1 md:pr-2 md:pt-2 2xl:pt-8">
                <div className="space-y-2 md:space-y-3">
                  {winners.map((item, idx) => (
                    <div
                      key={item.id || `${item.user}-${idx}`}
                      className={`winner-card rounded-2xl bg-[#111317] cursor-pointer border border-[#2B2D33] px-3 md:px-4 py-2.5 md:py-3 flex items-center gap-3 md:gap-4 transition-all duration-300 hover:border-[#F0B43A]/60 hover:shadow-[0_0_16px_rgba(240,180,58,0.22)] ${
                        idx === 0 ? 'winner-new' : ''
                      }`}
                    >
                      <div className="w-16 md:w-20 text-center shrink-0">
                        <p className="text-[#FFF29C] text-sm md:text-base font-semibold leading-tight">
                          {item.time}
                        </p>
                        <p className="text-[#8A8E99] text-[11px] md:text-xs leading-tight">
                          {item.date}
                        </p>
                      </div>

                      <p className={`${orbitronClassName} flex-1 text-white text-base md:text-[20px] font-semibold tracking-wide`}>
                        {item.user}
                      </p>

                      <div className="relative shrink-0 w-[128px] md:w-[178px] aspect-[195/58]">
                        <Image
                          src="/asset/minigame/mini_lable_money.png"
                          alt="Amount label"
                          fill
                          className="object-contain pointer-events-none select-none"
                        />
                        <span
                          className={`${orbitronClassName} absolute inset-0 flex items-center justify-end md:px-4 text-[#ECD06F] text-[11px] md:text-[16px] font-extrabold tracking-[0.03em]`}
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
            className="rounded-[32px] shadow-[0_0_30px_rgba(240,180,58,0.18)]"
            style={{ background: FRAME_BORDER_GRADIENT, padding: '2px 6px 2px' }}
          >
            <div className="relative rounded-t-[32px] rounded-b-[26px] bg-[#0E0F12]/90 p-[clamp(10px,3vw,16px)] pt-[clamp(46px,13vw,66px)] md:pt-14 xl:pt-12 h-full">
              <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10 w-full flex justify-center">
                <Image
                  src="/asset/minigame/TERMS_CONDITIONS.png"
                  alt="Syarat dan ketentuan"
                  width={786}
                  height={164}
                  className="h-auto w-[min(100%,420px)]"
                  priority
                />
              </div>

              <div className="lux-scrollbar max-h-[clamp(260px,52vh,520px)] min-[1920px]:max-h-[clamp(520px,68vh,784px)] overflow-y-auto pr-1 md:pr-2 text-[#E7E9ED] text-[clamp(12px,3.2vw,14px)] md:text-[22px] h-full leading-relaxed space-y-4">
                <ul className="list-disc pl-5 space-y-2 marker:text-[#fff]">
                  <li>{t('terms.rule1')}</li>
                  <li>{t('terms.rule2')}</li>
                  <li>{t('terms.rule3')}</li>
                  <li>{t('terms.rule4')}</li>
                  <li>{t('terms.rule5')}</li>
                </ul>

                <div className="space-y-3">
                  <h4 className="text-[#FFD36B] font-bold text-sm md:text-xl">{t('terms.winSectionTitle')}</h4>
                  <ul className="list-disc pl-5 space-y-2 marker:text-[#fff]">
                    <li>{t('terms.winRule1')}</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[#FFD36B] font-bold text-sm md:text-xl">{t('terms.example1Title')}</h4>
                  <p>{t('terms.example1Line1')}</p>
                  <p>{t('terms.example1Line2')}</p>
                  <p>{t('terms.example1Line3')}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[#FFD36B] font-bold text-sm md:text-xl">{t('terms.example2Title')}</h4>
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

      <Footer />

      <style jsx>{`
        .lux-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #e2ab39 #101217;
        }
        .lux-scrollbar::-webkit-scrollbar {
          width: 8px;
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
        .winner-card:hover {
          transform: translateY(-2px);
        }
        .winner-new {
          animation: winnerPushIn 280ms ease-out;
        }
        .wheel-frame-glow {
          animation: wheelGlowPulse 0.75s ease-in-out infinite;
          will-change: filter;
        }
        .wheel-frame-aura {
          animation: wheelAuraPulse 0.75s ease-in-out infinite;
          will-change: box-shadow, opacity;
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
            filter: drop-shadow(0 0 10px rgba(255, 214, 95, 0.55))
              drop-shadow(0 0 24px rgba(255, 214, 95, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 20px rgba(255, 214, 95, 1))
              drop-shadow(0 0 42px rgba(255, 214, 95, 0.82));
          }
        }
        @keyframes wheelAuraPulse {
          0%,
          100% {
            opacity: 0.62;
            box-shadow:
              0 0 18px rgba(255, 214, 95, 0.58),
              0 0 34px rgba(255, 214, 95, 0.4),
              inset 0 0 10px rgba(255, 214, 95, 0.24);
          }
          50% {
            opacity: 1;
            box-shadow:
              0 0 30px rgba(255, 214, 95, 1),
              0 0 64px rgba(255, 214, 95, 0.78),
              inset 0 0 16px rgba(255, 214, 95, 0.35);
          }
        }
        @keyframes winnerPushIn {
          0% {
            opacity: 0.82;
            transform: translateY(-10px);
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
