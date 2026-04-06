'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { menus } from '@/app/utils/menu';
import Input from '@/app/components/Input';
import { RiSearchLine } from 'react-icons/ri';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import GameMobileCard from '@/app/home/components/GameMobileCard';
import { useIsMobile } from '@/app/components/login/useIsMobile';
import useFishing from '../logic/useFishing';
import { useDebounce } from 'use-debounce';

export default function FishingMobile() {
  const { games, launchGame, searchGames, provider, setProvider, loading } =
    useFishing();

  const [searchTerm, setSearchTerm] = useState('');
  const t = useTranslations('fishing');
  const tCommon = useTranslations('common');
  const isMobile = useIsMobile();

  const fishingProviders = menus[5]?.subMenu || [];

  const [searchStr] = useDebounce(searchTerm, 500);

  useEffect(() => {
    searchGames(searchStr);
  }, [searchStr]);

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
          className="!h-[36px] bg-[#fff] border border-[#8C8C8C] !placeholder:text-[#464646]"
        />
      </div>

      <div className="w-full flex gap-3  relative px-3 bg-[#004266]">
        <div className="flex flex-col gap-2 w-[66px] sticky top-[148px] z-[10] h-[calc(100vh-280px)] overflow-y-auto no-scrollbar s">
          {fishingProviders.map((providerItem: any) => (
            <div
              className={cn(
                'h-[45px] w-full cursor-pointer',
                !providerItem.providerId &&
                  'grayscale cursor-not-allowed opacity-50'
              )}
              key={providerItem.key}>
              <button
                key={providerItem.key}
                className={cn(
                  `flex items-center justify-center !w-full !h-[45px] px-[8px] rounded-[4px] cursor-pointer`,
                  providerItem.key === provider.key
                    ? 'bg-[#2D2718] border border-[#0095E6] shadow-[0px_0px_8px_0px_#88D3FC]'
                    : 'bg-[#FFFFFF1A] '
                )}
                onClick={() => {
                  if (!providerItem.providerId) return;
                  setProvider(providerItem, searchStr);
                }}>
                {'logo' in providerItem && providerItem.logo ? (
                  <Image
                    src={providerItem.logo as string}
                    alt={providerItem.key.toString()}
                    height={31}
                    width={74}
                    className="w-auto h-[22px] object-scale-down pointer-events-none"
                  />
                ) : null}
              </button>
            </div>
          ))}
        </div>
        <div className="flex flex-1 grid grid-cols-3 gap-2 h-fit pb-3">
          {games.length === 0 && loading
            ? Array.from({ length: 9 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-full rounded-lg bg-black-850 flex flex-col p-2 gap-2 animate-pulse">
                  <div className="w-full aspect-square rounded-lg bg-[#2a2a2a]" />
                  <div className="h-3 w-3/4 rounded bg-[#2a2a2a]" />
                </div>
              ))
            : games.map((game: any, index: any) => (
                <GameMobileCard
                  item={game}
                  key={index}
                  onClick={launchGame}
                  priority={index < 9}
                />
              ))}
        </div>
      </div>
    </>
  );
}
