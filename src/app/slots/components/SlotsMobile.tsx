'use client';
import React, { useEffect, useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import Input from '@/app/components/Input';
import { RiSearchLine } from 'react-icons/ri';
import { menus } from '@/app/utils/menu';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import GameMobileCard from '@/app/home/components/GameMobileCard';
import { useIsMobile } from '@/app/components/login/useIsMobile';
import useSlots from '../logic/useSlots';
import Button from '@/app/components/Button';
import { useDebounce } from 'use-debounce';

export default function SlotsMobile({
  games: gamesMokup,
  handleTabClick,
}: {
  games: any[];
  handleTabClick: (tab: any) => void;
}) {
  const {
    games: gamesData,
    launchGame,
    pagination,
    loadMore,
    searchGames,
    provider,
    setProvider,
    loading,
  } = useSlots();
  const t = useTranslations('slots');
  const tCommon = useTranslations('common');
  const isMobile = useIsMobile();

  const [searchTerm, setSearchTerm] = useState('');
  const mobileListTopRef = useRef<HTMLDivElement | null>(null);
  const scrollToTop = () => {
    mobileListTopRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });

    const scrollingElement = document.scrollingElement as HTMLElement | null;
    if (scrollingElement) scrollingElement.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    let parent = mobileListTopRef.current?.parentElement;
    while (parent) {
      const isScrollable = /(auto|scroll)/.test(
        window.getComputedStyle(parent).overflowY,
      );
      if (isScrollable) {
        parent.scrollTop = 0;
      }
      parent = parent.parentElement;
    }
  };

  const slotsProviders = menus[0]?.subMenu || [];

  const games = useMemo(
    () => (provider?.providerId ? gamesData : gamesMokup),
    [provider, gamesData, gamesMokup],
  );

  const [searchStr] = useDebounce(searchTerm, 500);

  useEffect(() => {
    searchGames(searchStr);
  }, [searchGames, searchStr]);

  useEffect(() => {
    if (!provider?.key) return;

    scrollToTop();
    const rafId = window.requestAnimationFrame(() => {
      scrollToTop();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [provider?.key]);

  if (!isMobile) return <></>;

  return (
    <>
      <div className="w-full sticky top-[88px] z-10 p-3 bg-[#004266]">
        <Input
          placeholder={tCommon('searchGames')}
          variant="border"
          icon={<RiSearchLine className="text-[#464646] w-4 h-4 " />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          showIconClose={false}
          className="!h-[36px] bg-white border border-[#8C8C8C] !placeholder:text-[#464646]"
        />
      </div>

      <div ref={mobileListTopRef} className="!w-full flex gap-3  relative px-3 bg-[#004266]">
        <div className="flex flex-col gap-2 w-[66px] sticky top-[148px] z-[10] h-[calc(100vh-280px)] overflow-y-auto no-scrollbar pb-[calc(96px+env(safe-area-inset-bottom))]">
          {slotsProviders
            // Temporarily exclude the last provider item (keep for later)
            .slice(0, -1)
            .map((providerItem: any) => (
              <div className="h-[45px] w-full" key={providerItem.key}>
                <button
                  key={providerItem.key}
                  className={cn(
                    `flex items-center justify-center !w-full h-[45px] px-1.5 rounded-[4px] cursor-pointer`,
                    providerItem.key === provider.key
                      ? 'bg-[#fff] border border-[#0095E6] shadow-[0px_0px_8px_0px_#88D3FC] rounded-[4px]'
                      : 'bg-[#ebebeb] ',
                    !providerItem?.providerId &&
                      'grayscale cursor-not-allowed opacity-50',
                  )}
                  onClick={() => {
                    scrollToTop();
                    handleTabClick(providerItem);
                    setProvider(providerItem, searchStr);
                  }}>
                  {'logo' in providerItem && providerItem.logo ? (
                    <Image
                      src={providerItem.logo as string}
                      alt={providerItem.key.toString()}
                      height={40}
                      width={74}
                      className="w-auto h-10 object-contain pointer-events-none scale-105"
                    />
                  ) : null}
                </button>
              </div>
            ))}
        </div>
        <div className=" flex flex-col w-full">
          <div className=" grid grid-cols-3 gap-2  h-fit pb-3">
            {games.length === 0 && loading
              ? Array.from({ length: 12 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-full rounded-lg bg-black-850 flex flex-col p-2 gap-2 animate-pulse">
                    <div className="w-full aspect-square rounded-lg bg-[#2a2a2a]" />
                    <div className="h-3 w-3/4 rounded bg-[#2a2a2a]" />
                  </div>
                ))
              : games.map((game, index) => (
                  <GameMobileCard
                    item={game}
                    key={index}
                    onClick={launchGame}
                    priority={index < 9}
                  />
                ))}
          </div>

          {pagination.totalPages > pagination.page && (
            <div className="flex justify-center mb-10">
              <Button
                onClick={() => loadMore()}
                variant="solid-blue"
                loading={loading}
                className="px-4 text-black font-medium">
                {t('loadMore')}
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
