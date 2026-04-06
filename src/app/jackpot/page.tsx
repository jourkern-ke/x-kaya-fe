'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import GameMobileCard from '../home/components/GameMobileCard';
import Input from '../components/Input';
import { RiSearchLine } from 'react-icons/ri';
import { menus } from '../utils/menu';
import { cn } from '../utils/utils';
import { useDebounce } from 'use-debounce';
import useJackpot from './logic/useJackpot';
import { useTranslations } from 'next-intl';
import Button from '../components/Button';

export default function JackpotPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const hasInitializedProviderRef = useRef(false);
  const jackpotListTopRef = useRef<HTMLDivElement | null>(null);
  const tCommon = useTranslations('common');
  const t = useTranslations('slots');
  const slotsProviders = menus[0]?.subMenu || [];
  const {
    games,
    loading,
    launchGame,
    pagination,
    loadMore,
    searchGames,
    setProvider,
    provider,
  } = useJackpot();

  const [searchStr] = useDebounce(searchTerm, 500);

  const scrollToTop = () => {
    jackpotListTopRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
    const scrollingElement = document.scrollingElement as HTMLElement | null;
    if (scrollingElement) scrollingElement.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  useEffect(() => {
    searchGames(searchStr);
  }, [searchGames, searchStr]);

  useEffect(() => {
    if (hasInitializedProviderRef.current) return;

    const defaultProvider =
      slotsProviders.find((item: any) => item?.providerId) || slotsProviders[0];

    if (defaultProvider) {
      setProvider(defaultProvider, '');
      setSearchTerm('');
    }

    hasInitializedProviderRef.current = true;
  }, [setProvider, slotsProviders]);

  const handleTabClick = (providerSelect: any) => {
    if (!providerSelect.providerId) return;
    scrollToTop();
    setProvider(providerSelect, searchStr);
  };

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

  return (
    <div className="w-full text-white pt-[72px] flex md:hidden flex-col py-3 items-center gap-4 mb-[62px] bg-[#004266]">
      {/* <div className="relative w-full flex items-center flex-col h-[63px] px-3">
        <Image
          src="/asset/jpot/bg_jackpot.png"
          alt="Jackpot"
          width={287}
          height={63}
          className="h-[63px] w-auto"
        />
        <FlipNumberJackpot className="absolute right-1/2 translate-x-[50%] bottom-[20px] text-[18px]" />
      </div> */}
      {/* <div className="grid grid-cols-4 gap-2 w-full px-3">
        {topSlots.map((item, index) => (
          <GameMobileCard
            key={item.id}
            item={item}
            onClick={launchGameSlots}
            priority={index < 8}
          />
        ))}
      </div> */}

      <div className="w-full z-[10] sticky top-[63px] bg-[#004266] py-2 space-y-4 px-3">
        <div className="w-full">
          <Input
            placeholder={tCommon('searchGames')}
            variant="border"
            icon={<RiSearchLine className="text-[#464646] w-4 h-4" />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            showIconClose={false}
            className="!h-[36px] bg-[#fff] !placeholder:text-[#464646]"
          />
        </div>

        <div className="flex flex-row gap-2 w-full overflow-x-auto no-scrollbar">
          {slotsProviders.slice(0, -1).map((providerItem: any) => (
            <div
              className={cn(
                'h-[32px] w-[66px]',
                !providerItem.providerId &&
                  'grayscale cursor-not-allowed opacity-50',
              )}
              key={providerItem.key}>
              <button
                key={providerItem.key}
                className={cn(
                  `flex items-center justify-center h-[32px] w-[66px] px-2 rounded-[4px]`,
                  providerItem.key === provider.key
                    ? 'bg-[#fff] border border-[#00A6FF]'
                    : 'bg-[#5f5f5f]',
                )}
                onClick={() => handleTabClick(providerItem)}>
                {'logo' in providerItem && providerItem.logo ? (
                  <Image
                    src={providerItem.logo as string}
                    alt={providerItem.key.toString()}
                    height={31}
                    width={74}
                    className="w-full h-auto object-scale-down"
                  />
                ) : null}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div ref={jackpotListTopRef} className="grid grid-cols-4 gap-2 w-full px-3">
        {games.length === 0 && loading
          ? Array.from({ length: 16 }).map((_, idx) => (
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
                priority={index < 8}
              />
            ))}
      </div>

      {pagination.totalPages > pagination.page && (
        <div className="flex justify-center mb-10">
          <Button
            onClick={() => loadMore()}
            variant="solid-dark-blue"
            loading={loading}
            className="px-4 text-white h-[28px] font-medium">
            {t('loadMore')} 
          </Button>
        </div>
      )}
    </div>
  );
}
