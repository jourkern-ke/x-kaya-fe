'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Input from '@/app/components/Input';
import { RiSearchLine } from 'react-icons/ri';
import { menus } from '@/app/utils/menu';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import useSlots from '@/app/slots/logic/useSlots';
import Button from '@/app/components/Button';
import { useDebounce } from 'use-debounce';
import RTPSlotCard from './RTPSlotCard';
import SwiperBanner from '@/app/home/components/SwiperBanner';
import NotificationBar from '@/app/home/components/NotificationBar';

export default function RTPSlotsMobile({
  games: gamesMock,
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
  const [searchTerm, setSearchTerm] = useState('');
  const [searchStr] = useDebounce(searchTerm, 500);

  const slotsProviders = menus[0]?.subMenu || [];
  const games = useMemo(
    () => (provider?.providerId ? gamesData : gamesMock),
    [provider, gamesData, gamesMock]
  );

  useEffect(() => {
    searchGames(searchStr);
  }, [searchStr, searchGames]);

  return (
    <div className="w-full text-white pt-[60px] mb-[62px] bg-[#004266]">
      <NotificationBar />
      <SwiperBanner />
      <div className="w-full sticky top-[64px] z-10 p-3 bg-[#004266]">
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

      <div className="!w-full flex gap-3 relative px-3">
        <div className="flex flex-col gap-2 w-[66px] sticky top-[124px] z-[10] h-[calc(100vh-280px)] overflow-y-auto no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-10">
          {slotsProviders
            .slice(0, -1)
            .map((providerItem: any) => (
              <div className="h-[45px] w-full" key={providerItem.key}>
                <button
                  className={cn(
                    'flex items-center justify-center !w-full h-[45px] px-1.5 rounded-[4px] cursor-pointer',
                    providerItem.key === provider.key
                      ? 'bg-[#e8f6ff] border border-[#0085CC]'
                      : 'bg-[#fff] border border-[#EBEBEB]',
                    !providerItem?.providerId &&
                      'grayscale cursor-not-allowed opacity-50'
                  )}
                  onClick={() => {
                    handleTabClick(providerItem);
                    setProvider(providerItem, searchStr);
                  }}
                >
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
        <div className="flex flex-col w-full">
          <div className="grid grid-cols-3 gap-2 h-fit pb-3">
            {games.length === 0 && loading
              ? Array.from({ length: 12 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-full rounded-lg bg-black-850 flex flex-col p-2 gap-2 animate-pulse"
                  >
                    <div className="w-full aspect-square rounded-lg bg-[#2a2a2a]" />
                    <div className="h-3 w-3/4 rounded bg-[#2a2a2a]" />
                  </div>
                ))
              : games.map((game, index) => (
                  <RTPSlotCard
                    item={game}
                    key={index}
                    onClick={launchGame}
                    priority={index < 9}
                    isMobile
                  />
                ))}
          </div>

          {pagination.totalPages > pagination.page && (
            <div className="flex justify-center mb-10">
              <Button
                onClick={() => loadMore()}
                variant="solid-blue"
                loading={loading}
                className="px-4 text-white font-medium"
                // style={{
                //   background: 'linear-gradient(180deg, #0085CC, #004266)',
                // }}
              >
                {t('loadMore')}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

