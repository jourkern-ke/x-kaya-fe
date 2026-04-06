'use client';

import Image from 'next/image';
import { cn } from '@/app/utils/utils';
import FlipNumberJackpot from './FlipNumberJackpot';
import GameMobileCard from './GameMobileCard';
import LazySection from './LazySection';
import useLaunchGameCasino from '../logic/lauchGameCasino';
import useLaunchGame from '@/app/live-casino/logic/useLaunchGame';
import useLaunchGameSport from '@/app/sport/logic/useLaunchGameSport';
import { GAME_PROVIDER_ID, MENU_GAME_CATEGORY } from '@/app/utils/constants';
import useGetGames from '../logic/useGetGames';
import Button from '@/app/components/Button';
import { useTranslations } from 'next-intl';

interface props {
  categoriesMobile: any[];
}
export default function HomeMobile({ categoriesMobile }: props) {
  const { liveCasinoGames, launchGameCasino } = useLaunchGameCasino();
  const { launchMenuGame } = useLaunchGame();
  const t = useTranslations('slots');
  const { launchGameSport } = useLaunchGameSport();
  const {
    games,
    hasNextPage,
    launchGame,
    loadMore,
    isFetchingNextPage,
    isLoading,
  } = useGetGames(32);

  return (
    <div className="flex md:hidden flex-col bg-white">
      <section className="pt-3 ">
        {/* <div className="flex w-full items-center justify-center mb-3">
          <Image
            src="https://cdn-du.testingsystem.xyz/asset/category/recommend_title.png"
            alt="jackpotheader"
            width={140}
            height={20}
            sizes="(max-width: 767px) 140px, 50vw"
            quality={70}
          />
        </div> */}
        <div className="grid grid-cols-6 gap-2 px-3 pb-2">
          {categoriesMobile.map((category, index) => (
            <div
              key={category.id}
              onClick={() => {
                if (index === 0 || index === 1 || index === 2) {
                  launchGameCasino(liveCasinoGames[index]);
                } else if (index === 4) {
                  launchMenuGame({
                    providerId: MENU_GAME_CATEGORY.liveCasinoSexy,
                  });
                } else {
                  launchGameSport(GAME_PROVIDER_ID.sabasports);
                }
              }}
              className={cn(
                'relative rounded-lg cursor-pointer',
                index > 2 ? 'col-span-3' : 'col-span-2',
              )}>
              <Image
                src={category.image}
                alt="bg"
                width={1152}
                height={409}
                className="w-full h-auto object-cover"
                sizes="(max-width: 767px) 50vw, 100vw"
                quality={70}
              />
            </div>
          ))}
        </div>
      </section>

      <LazySection minHeight={280}>
        <section
          className="pt-4 pb-4 px-3 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/asset/banner/bg_jackpot.jpg)' }}
        >
          <div className="flex relative w-full items-center justify-center mb-2">
            <Image
              src="/asset/category/top_jackpots_title.png"
              alt="jackpotheader"
              width={141}
              height={20}
              className="w-full h-auto object-cover"
              sizes="(max-width: 767px) 141px, 50vw"
              quality={70}
            />

            <FlipNumberJackpot className="absolute right-1/2 translate-x-[50%] bottom-[21px] text-[20px]" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {games.length === 0 && isLoading
              ? Array.from({ length: 18 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-full rounded-lg bg-black-850 flex flex-col p-[10px] pb-2 gap-2 animate-pulse">
                    <div className="w-full aspect-square rounded-lg bg-[#2a2a2a]" />
                    <div className="h-4 w-3/4 rounded bg-[#2a2a2a]" />
                  </div>
                ))
              : games.map((item, index) => (
                  <GameMobileCard
                    key={index}
                    item={item}
                    onClick={launchGame}
                    priority={index === 0}
                  />
                ))}
          </div>

          {hasNextPage && (
            <div className="flex justify-center mb-10 pt-3">
              <Button
                loading={isFetchingNextPage}
                onClick={() => loadMore()}
                variant="solid-dark-blue"
                className="px-4 text-white font-medium h-[28px]">
                {t('loadMore')}
              </Button>
            </div>
          )}
        </section>
      </LazySection>
    </div>
  );
}
