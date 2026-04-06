'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Footer from '@/app/components/Footer';
import Image from 'next/image';
import SwiperBanner from './SwiperBanner';
import NotificationBar from './NotificationBar';
import { FaChevronRight } from 'react-icons/fa';
import { cn } from '@/app/utils/utils';
import LazySection from './LazySection';
import usePromotionContents from '@/app/promotion/hooks/usePromotionContents';
import { promotions } from '@/app/promotion/components/Data';
import FlipNumberFishing from './FlipNumberFishing';
import FlipNumberJackpot from './FlipNumberJackpot';
import { useRouter } from 'next/navigation';
import useLaunchGameCasino from '../logic/lauchGameCasino';
import useLaunchGame from '@/app/hooks/useLaunchGame';
import PromotionDetailModal from '@/app/promotion/components/PromotionDetailModal';
import { Promotion } from '@/app/services/bank/types';
import useSlots from '../logic/useSlots';
import useTopFishing from '../logic/useTopFishing';
import { GAME_PROVIDER_ID, THUMB_GAME_DEFAULT } from '@/app/utils/constants';

// Helper function to sanitize image sources
const sanitizeImageSrc = (src: string | undefined | null): string => {
  if (!src)
    return 'https://cdn-du.testingsystem.xyz/asset/category/golden_game.png';
  const trimmedSrc = src.trim();
  return (
    trimmedSrc ||
    'https://cdn-du.testingsystem.xyz/asset/category/golden_game.png'
  );
};

interface props {
  categories: any[];
  casinos: any[];
}

type PromotionCard = {
  key: string;
  image: string;
  alt: string;
  onClick?: () => void;
};

type WinnerRow = {
  id: string;
  time: string;
  date: string;
  user: string;
  amount: string;
};

const WINNER_NAMES = ['ANH', 'BUDI', 'SITI', 'RIZ', 'HANA', 'JON', 'LIN', 'DWI'];

const pad2 = (value: number) => value.toString().padStart(2, '0');

const formatWinnerDate = (date: Date) =>
  `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;

const formatWinnerTime = (date: Date) =>
  `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;

const formatWinnerAmount = (value: number) =>
  `${value.toLocaleString('en-US').replace(/,/g, '.')} IDR`;

const buildFakeWinnerRow = (offsetMinutes = 0): WinnerRow => {
  const date = new Date();
  if (offsetMinutes > 0) {
    date.setMinutes(date.getMinutes() - offsetMinutes);
  }
  const baseName = WINNER_NAMES[Math.floor(Math.random() * WINNER_NAMES.length)];
  const amountSteps = [1000, 1200, 1500, 2000, 2500, 3000, 5000];
  const amount = amountSteps[Math.floor(Math.random() * amountSteps.length)];

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    time: formatWinnerTime(date),
    date: formatWinnerDate(date),
    user: `${baseName}${'*'.repeat(6)}`,
    amount: formatWinnerAmount(amount),
  };
};

const buildInitialWinnerRows = (count = 6): WinnerRow[] =>
  Array.from({ length: count }, (_, index) => buildFakeWinnerRow(index * 4 + 1));

export default function HomeDesktop({ categories, casinos }: props) {
  const router = useRouter();
  const { launchGameCasino } = useLaunchGameCasino();
  const { launchGame: launchGameWithProviderId } = useLaunchGame();
  const { promotionContents } = usePromotionContents({ size: 10, page: 1 });
  const { topSlots, launchGame } = useSlots();
  const { topFishing, setTopFishing } = useTopFishing();

  const [scrollContainerFishing, setScrollContainerFishing] =
    useState<HTMLDivElement | null>(null);
  const [scrollContainerJackpot, setScrollContainerJackpot] =
    useState<HTMLDivElement | null>(null);
  const [scrollContainerPromotions, setScrollContainerPromotions] =
    useState<HTMLDivElement | null>(null);
  const [, setCanScrollLeftPromotions] = useState(false);
  const [, setCanScrollRightPromotions] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(
    null
  );

  // const [topFishingList, setTopFishingList] = useState(topFishing);
  const [topJackpotsList, setTopJackpotsList] = useState(topSlots);
  const [winnerRows, setWinnerRows] = useState<WinnerRow[]>(() =>
    buildInitialWinnerRows(6)
  );

  const handleScrollRightJackpot = () => {
    if (scrollContainerJackpot) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerJackpot;
      const isAtEnd = scrollLeft + clientWidth >= scrollWidth - clientWidth;

      scrollContainerJackpot.scrollBy({
        left: clientWidth * 0.25,
        behavior: 'smooth',
      });

      if (isAtEnd) {
        setTopJackpotsList((prev) => [...prev, ...topSlots]);
      }
    }
  };

  const handleScrollRightFishing = () => {
    if (scrollContainerFishing) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerFishing;
      const isAtEnd = scrollLeft + clientWidth >= scrollWidth - clientWidth;

      scrollContainerFishing.scrollBy({
        left: clientWidth * 0.25 - 4,
        behavior: 'smooth',
      });

      if (isAtEnd) {
        setTopFishing((prev) => [...prev, ...topFishing]);
      }
    }
  };

  const handleScrollRightPromotions = () => {
    if (!scrollContainerPromotions) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerPromotions;
    const maxScrollLeft = scrollWidth - clientWidth;
    const isAtEnd = scrollLeft >= maxScrollLeft - 4;

    if (isAtEnd) {
      scrollContainerPromotions.scrollTo({
        left: 0,
        behavior: 'smooth',
      });
      return;
    }

    scrollContainerPromotions.scrollBy({
      left: clientWidth * 0.8,
      behavior: 'smooth',
    });
  };

  const handlePromotionClick = (promotion: Promotion) => {
    setSelectedPromotion(promotion);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPromotion(null);
  };

  const mockPromotions: PromotionCard[] = [
    { key: 'mock-1', image: '/asset/banner/Promo_desktop.png', alt: 'Promo 1' },
    { key: 'mock-2', image: '/asset/banner/Promo_desktop.png', alt: 'Promo 2' },
    { key: 'mock-3', image: '/asset/banner/Promo_desktop.png', alt: 'Promo 3' },
    { key: 'mock-4', image: '/asset/banner/Promo_desktop.png', alt: 'Promo 4' },
  ];

  const promotionCards = useMemo<PromotionCard[]>(() => {
    const apiCards = promotionContents.map((promo) => ({
      key: promo.promotionId,
      image: sanitizeImageSrc((promo as { bannerUrl?: string }).bannerUrl),
      alt: promo.code || '',
      onClick: () => handlePromotionClick(promo),
    }));
    return apiCards.length > 0 ? apiCards : mockPromotions;
  }, [promotionContents, handlePromotionClick]);

  const promotionCount = promotionCards.length;
  const promotionContainerClass = cn(
    'gap-4 p-3',
    promotionCount > 3
      ? 'flex overflow-x-auto no-scrollbar'
      : 'grid',
    promotionCount === 1 && 'grid-cols-1 justify-items-center',
    promotionCount === 2 && 'grid-cols-2 justify-items-center',
    promotionCount === 3 && 'grid-cols-3',
    promotionCount === 1 && 'max-w-[440px] mx-auto',
    promotionCount === 2 && 'max-w-[880px] mx-auto',
  );

  useEffect(() => {
    setTopJackpotsList(topSlots);
  }, [topSlots]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let active = true;

    const scheduleNextRow = () => {
      const delayMs = (Math.floor(Math.random() * 3) + 3) * 1000; // 3s-5s
      timeoutId = setTimeout(() => {
        if (!active) return;
        setWinnerRows((prev) => [buildFakeWinnerRow(), ...prev].slice(0, 7));
        scheduleNextRow();
      }, delayMs);
    };

    scheduleNextRow();
    return () => {
      active = false;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!scrollContainerPromotions || promotionCount <= 3) {
      setCanScrollLeftPromotions(false);
      setCanScrollRightPromotions(false);
      return;
    }

    const updateScrollState = () => {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerPromotions;
      const maxScrollLeft = scrollWidth - clientWidth;
      setCanScrollLeftPromotions(scrollLeft > 4);
      setCanScrollRightPromotions(scrollLeft < maxScrollLeft - 4);
    };

    updateScrollState();
    scrollContainerPromotions.addEventListener('scroll', updateScrollState, {
      passive: true,
    });
    window.addEventListener('resize', updateScrollState);

    return () => {
      scrollContainerPromotions.removeEventListener(
        'scroll',
        updateScrollState,
      );
      window.removeEventListener('resize', updateScrollState);
    };
  }, [scrollContainerPromotions, promotionCount]);

  return (
    <div className="min-h-screen text-black pt-[106px]  overflow-x-hidden relative hidden md:block bg-white">
      <div
        className="relative z-10 overflow-x-hidden"
        >
        <SwiperBanner />
        <NotificationBar />
        <section className="pt-10 pb-6 ">
          <div className="w-[66.6667vw] mx-auto flex h-[17.5521vw] gap-[1.0417vw] items-stretch">
            <div className="flex min-w-0">
              <div
                className="grid h-full"
                style={{
                  gridTemplateColumns:
                    '12.1354vw 9.375vw 9.375vw 9.375vw',
                  gridTemplateRows: '8.151vw 8.151vw',
                  gap: '1.25vw',
                }}>
                {categories.map((category, index) => (
                  <div
                    key={category.id}
                    onClick={() => {
                      if (category?.disabled) return;
                      if (category?.providerId) {
                        launchGameWithProviderId(category?.providerId);
                      } else {
                        router.push(category.url);
                      }
                    }}
                    className={cn(
                      'cursor-pointer relative overflow-hidden hover:scale-[1.03] transition-all duration-300 ease-in-out',
                      index === 0 ? 'row-span-2' : '',
                      category?.disabled && 'grayscale cursor-not-allowed opacity-50'
                    )}>
                    <Image
                      src={sanitizeImageSrc(category.image)}
                      alt={category.name}
                      width={index === 0 ? 233 : 180}
                      height={index === 0 ? 337 : 156.5}
                      className="w-full h-full object-cover"
                      priority={index < 4}
                      sizes={index === 0
                        ? '(min-width: 1920px) 233px, 12.1354vw'
                        : '(min-width: 1920px) 180px, 9.375vw'
                      }
                      quality={70}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="w-[21.4063vw] shrink-0 relative self-stretch">
              <Image
                src="/asset/images/winner_list_table.png"
                alt="Winner List"
                fill
                className="object-cover object-[50%_100%] rounded-lg overflow-visible"
                priority
              />
              <div className="absolute z-10 left-[3.8%] right-[3.8%] top-[26.5%] bottom-[2.8%] overflow-hidden">
                <div className="flex flex-col gap-[0.55vw]">
                  {winnerRows.map((row) => (
                    <div
                      key={row.id}
                      className="winner-row-slide-in grid grid-cols-[1.2fr_1.7fr_1.2fr] items-center rounded-[8px] px-[0.8vw] py-[0.35vw]"
                      style={{ background: 'linear-gradient(90deg, rgba(249, 249, 249, 0.9) 0%, rgba(255, 248, 231, 0.9) 100%)' }}>
                      <div className="leading-none">
                        <p
                          className="font-bold text-[clamp(9px,0.9vw,12px)]"
                          style={{
                            background: 'linear-gradient(135.41deg, #4897F8 0%, #064CA2 106.82%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}>
                          {row.time}
                        </p>
                        <p className="text-[#5E5E5E] text-[clamp(8px,0.82vw,12px)] mt-[0.12vw]">
                          {row.date}
                        </p>
                      </div>
                      <p className="font-medium text-[#0D0D0D] tracking-[0.06em] text-[clamp(10px,1.0vw,16px)]">
                        {row.user}
                      </p>
                      <div className="flex items-center justify-end gap-[0.3vw]">
                        <Image
                          src="/asset/icons/icon_coin.png"
                          alt="coin"
                          width={20}
                          height={20}
                          className="w-[clamp(14px,1.1vw,22px)] h-[clamp(14px,1.1vw,22px)] object-contain"
                        />
                        <p className="font-bold text-[#D79F14] text-[clamp(9px,0.6vw,14px)]">
                          {row.amount}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[18%] bg-gradient-to-t from-[#ECF2F8] via-[#ECF2F8]/80 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <LazySection minHeight={360}>
          <section
            className="py-5"
            style={{ background: 'linear-gradient(94.3deg, #F0F3FF 0.27%, #FFFFFF 39.68%, #FFFFFF 59.39%, #EFF1F9 98.8%)' }}>
            <div className="w-2/3 mx-auto ">
            <div className="flex flex-col w-full gap-2 relative">
              <div className="flex justify-center">
                <div className="relative rounded-lg w-full 2xl:max-w-[1028px] max-w-[800px]" style={{ containerType: 'inline-size' }}>
                  <Image
                    src={sanitizeImageSrc('/asset/jpot/bg_gacor.png')}
                    alt="jpot_bg"
                    width={385}
                    height={249}
                    className="w-full h-auto object-contain"
                    sizes="100vw, 800px"
                    quality={70}
                  />
                  <div className="absolute bottom-[14%] left-[61.5%] z-10 -translate-x-1/2 pointer-events-none">
                    <FlipNumberJackpot />
                  </div>
                </div>
              </div>
              <div
                ref={setScrollContainerJackpot}
                className=" flex-7 flex overflow-x-scroll overflow-y-visible no-scrollbar relative py-4 h-[224px]">
                {topJackpotsList &&
                  topJackpotsList.map((item, index) => (
                    <div className="px-2 flex-shrink-0" style={{ width: 'calc(100% / 7.5)' }} key={index}>
                      <div
                        onClick={() => launchGame(item.id)}
                        className={cn(
                          'cursor-pointer w-full h-full flex-shrink-0 flex flex-col items-center justify-between rounded-lg p-1.5 xl:p-[10px] hover:transform hover:scale-[1.03] transition-all duration-300 ease-in-out hover:z-10 relative bg-cover bg-center bg-no-repeat'
                        )}
                        style={{ backgroundImage: "url('/asset/banner/banner-card-game.png')" }}>
                        <Image
                          src={sanitizeImageSrc(item.imageUrl)}
                          alt={item.name}
                          width={181}
                          height={180}
                          className="w-full h-auto object-cover rounded-[3px]"
                          sizes="(min-width: 1280px) 181px, (min-width: 768px) 12vw, 40vw"
                          quality={70}
                        />
                        <p className="text-black text-[14px] mt-2 font-orbitron line-clamp-1">
                          {item.name}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
              <button
                onClick={handleScrollRightJackpot}
                className="absolute cursor-pointer z-20 -right-10 top-[80%] transform -translate-y-1/2 bg-[#fff] border border-[#0095e64d] rounded-full h-8 w-8 flex items-center justify-center transition-colors">
                <FaChevronRight className="text-[#0095e6bf] w-4 h-4" />
              </button>
            </div>
            </div>
          </section>
        </LazySection>

        <LazySection minHeight={420}>
          <section
            className="py-5 pb-10 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/asset/images/casino_bg_section.png')" }}>
            <div className="w-2/3 mx-auto ">
              <div className="flex items-center mb-6 w-full justify-center">
                <span
                  className="inline-block font-[900] text-[36px] tracking-wider uppercase"
                  style={{
                    background: 'linear-gradient(90deg, #0095E6 6.47%, #006094 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0px 2px 0px rgba(0,80,140,0.3))',
                  }}>
                  HOT CASINO
                </span>
              </div>
            <div className="grid grid-cols-5 gap-0">
              {casinos.map((casino) => (
                <div
                  key={casino.id}
                  onClick={() => {
                    if (casino?.providerGameId)
                      launchGameCasino({
                        ...casino,
                        providerId: casino?.providerGameId,
                      });
                  }}
                  className="group/casino relative hover:transform hover:scale-[1.03] transition-all duration-300 ease-in-out cursor-pointer overflow-hidden rounded-lg">
                  <Image
                    src={sanitizeImageSrc(casino.image)}
                    alt={casino.provider}
                    width={337}
                    height={388}
                    className={cn(
                      'w-full h-auto object-cover transition-opacity duration-300',
                      casino.imageHover ? 'group-hover/casino:opacity-0' : ''
                    )}
                    sizes="(min-width: 1280px) 337px, (min-width: 768px) 20vw, 80vw"
                    quality={70}
                  />
                  {casino.imageHover && (
                    <Image
                      src={sanitizeImageSrc(casino.imageHover)}
                      alt={casino.provider}
                      width={337}
                      height={388}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover/casino:opacity-100 transition-opacity duration-300"
                      sizes="(min-width: 1280px) 337px, (min-width: 768px) 20vw, 80vw"
                      quality={70}
                    />
                  )}
                </div>
              ))}
            </div>
            </div>
          </section>
        </LazySection>

        <LazySection minHeight={360}>
          <section
            className="py-5"
            style={{ background: 'linear-gradient(94.3deg, #F0F3FF 0.27%, #FFFFFF 39.68%, #FFFFFF 59.39%, #EFF1F9 98.8%)' }}>
            <div className="w-2/3 mx-auto ">
              <div className="flex w-full items-center gap-2 mb-2 justify-center">
                {/* <Image
                  src={sanitizeImageSrc(
                    'https://cdn-du.testingsystem.xyz/asset/category/fishing_header_indo1.png'
                  )}
                  alt="fishingheader"
                  width={250}
                  height={44}
                  sizes="(min-width: 768px) 250px, 60vw"
                  quality={70}
                /> */}
              </div>

            <div className="flex flex-col w-full gap-2 relative">
              <div className="flex justify-center">
                <div className="relative rounded-lg w-full 2xl:max-w-[1028px] max-w-[800px]" style={{ containerType: 'inline-size' }}>
                  <Image
                    src={sanitizeImageSrc(
                      '/asset/fishing/fishing_desktop.png'
                    )}
                    alt="fishing_bg"
                    width={385}
                    height={248}
                    className="w-full h-auto object-contain"
                    sizes="100vw, 800px"
                    quality={70}
                  />
                  <div className="absolute bottom-[14%] left-[58%] z-10 -translate-x-1/2 pointer-events-none">
                    <FlipNumberFishing />
                  </div>
                </div>
              </div>
              <div
                ref={setScrollContainerFishing}
                className=" flex-7 flex overflow-x-scroll no-scrollbar relative py-4 pl-4">
                {topFishing &&
                  topFishing.map((item, index) => (
                    <div
                      onClick={() => launchGame(item.id)}
                      className="w-1/6 pr-4 flex-shrink-0 cursor-pointer"
                      key={index}>
                      <div
                        className={cn(
                          'w-full h-full flex-shrink-0 flex flex-col items-center justify-between rounded-lg p-1.5 xl:p-[10px] hover:transform hover:scale-[1.03] transition-all duration-300 ease-in-out hover:z-10 relative bg-cover bg-center bg-no-repeat'
                        )}
                        style={{ backgroundImage: "url('/asset/banner/banner-card-game.png')" }}>
                        <Image
                          src={
                            sanitizeImageSrc(item.imageUrl) ||
                            THUMB_GAME_DEFAULT
                          }
                          alt={item.name}
                          width={181}
                          height={180}
                          className="w-full h-auto object-cover"
                          sizes="(min-width: 1280px) 181px, (min-width: 768px) 12vw, 40vw"
                          quality={70}
                        />
                        <p className="text-black font-bold text-base mt-2 font-orbitron line-clamp-1">
                          {item.name}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
              <button
                onClick={handleScrollRightFishing}
                className="absolute z-20 cursor-pointer -right-10 top-[80%] transform -translate-y-1/2 bg-[#FFFFFF] border border-[#0095E64D] rounded-full h-8 w-8 flex items-center justify-center transition-colors">
                <FaChevronRight className="text-[#0095E6BF] w-4 h-4" />
              </button>
            </div>
            </div>
          </section>
        </LazySection>

        <LazySection minHeight={300}>
          <section className="py-5 relative">
            <div className="w-2/3 mx-auto ">
              <div className="flex items-center mb-3 w-full justify-center">
                <span
                  className="inline-block font-[900] text-[36px] tracking-wider uppercase"
                  style={{
                    background: 'linear-gradient(90deg, #0095E6 6.47%, #006094 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0px 2px 0px rgba(0,80,140,0.3))',
                  }}>
                  PROMOSI
                </span>
              </div>
            <div className="relative">
              <div
                ref={setScrollContainerPromotions}
                className={promotionContainerClass}
              >
                {promotionCards.map((promo) => (
                  <div
                    key={promo.key}
                    onClick={promo.onClick}
                    className={cn(
                      'cursor-pointer flex-shrink-0 hover:transform hover:scale-[1.03] transition-all duration-300 ease-in-out z-10 relative',
                      promotionCount > 3 ? 'w-[360px]' : 'w-full'
                    )}>
                    <Image
                      src={sanitizeImageSrc(promo.image)}
                      alt={promo.alt}
                      width={407}
                      height={123}
                      className="w-full h-auto rounded-lg"
                      sizes="(min-width: 1280px) 407px, (min-width: 768px) 25vw, 80vw"
                      quality={70}
                    />
                  </div>
                ))}
              </div>
              {promotionCount > 3 && (
                <button
                  onClick={handleScrollRightPromotions}
                  className="absolute z-20 -right-10 cursor-pointer top-1/2 transform -translate-y-1/2 bg-[#FFFFFF] border border-[#0095E64D] rounded-full h-8 w-8 flex items-center justify-center transition-colors"
                >
                  <FaChevronRight className="text-[#0095E6BF] w-4 h-4" />
                </button>
              )}
            </div>
            </div>
          </section>
        </LazySection>

        <Footer />
      </div>
      <PromotionDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        promotion={selectedPromotion}
      />
      <style jsx global>{`
        @keyframes winnerRowSlideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .winner-row-slide-in {
          animation: winnerRowSlideIn 280ms ease-out;
        }
      `}</style>
    </div>
  );
}
