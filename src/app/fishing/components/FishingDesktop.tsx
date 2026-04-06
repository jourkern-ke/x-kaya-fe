'use client';
import React from 'react';
import Image from 'next/image';
import { menus } from '@/app/utils/menu';
import Button from '@/app/components/Button';
import Footer from '@/app/components/Footer';
import QuickGameCard from '@/app/quick-game/components/QuickGameCard';
import { cn } from '@/lib/utils';
import useFishing from '../logic/useFishing';
import { useTranslations } from 'next-intl';

export default function FishingDesktop() {
  const {
    games,
    pagination,
    loading,
    loadMore,
    launchGame,
    setProvider,
    provider,
  } = useFishing();
  const t = useTranslations('slots');

  return (
    <div className="min-h-screen text-black pt-[106px] md:flex flex-col hidden overflow-x-hidden">
      <div
        className="flex-1"
        style={{
          backgroundImage: "url('/asset/images/bg_game_tab.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}>
      <div className="w-2/3 mx-auto">
        <div className="flex gap-2 justify-start mt-6 mb-8 w-full">
          {menus[5]?.subMenu?.map((tab: any) => (
            <div
              className={cn(
                'flex flex-1 max-w-[120px]',
                !tab.providerId && 'grayscale cursor-not-allowed opacity-50'
              )}
              key={tab.key}>
              <Button
                key={tab.key}
                variant={
                  provider.key === tab.key ? 'outline-third' : 'border-gray'
                }
                className={cn(`!justify-center !py-0 !w-full !h-[44px]`)}
                onClick={() => {
                  if (!tab.providerId) return;
                  setProvider(tab);
                }}>
                {'logo' in tab && tab.logo ? (
                  <Image
                    src={tab.logo}
                    alt="live casino"
                    fill
                    className={cn(
                      'w-auto h-[31px] object-contain pointer-events-none',
                      tab.key === 'CQ9GAMING' && '!py-[8px]'
                    )}
                  />
                ) : null}
              </Button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-6 2xl:gap-6 gap-4 md:mb-10">
          {games.length === 0 && loading
            ? Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-full rounded-lg bg-black-850 flex flex-col p-[10px] pb-2 gap-2 animate-pulse">
                  <div className="w-full aspect-square rounded-lg bg-[#2a2a2a]" />
                  <div className="h-4 w-3/4 rounded bg-[#2a2a2a]" />
                </div>
              ))
            : games.map((game, idx) => (
                <QuickGameCard
                  key={idx}
                  item={game}
                  onClick={launchGame}
                  priority={idx < 12}
                />
              ))}
        </div>

        {pagination.totalPages > pagination.page && !loading && (
          <div className="flex justify-center mb-10">
            <Button
              onClick={loadMore}
              variant="solid-blue"
              className="px-4 text-white font-medium">
              {t('loadMore')}
            </Button>
          </div>
        )}
      </div>
      </div>
      <Footer />
    </div>
  );
}
