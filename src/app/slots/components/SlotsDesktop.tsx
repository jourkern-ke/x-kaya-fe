'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { menus } from '@/app/utils/menu';
import Button from '@/app/components/Button';
import Input from '@/app/components/Input';
import Footer from '@/app/components/Footer';
import QuickGameCard from '@/app/quick-game/components/QuickGameCard';
import useSlots from '../logic/useSlots';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import { FaChevronDown } from 'react-icons/fa6';
import { RiSearchLine } from 'react-icons/ri';
import { useDebounce } from 'use-debounce';

export default function SlotsDesktop({
  games,
  handleTabClick,
}: {
  games: any[];
  handleTabClick: (tab: any) => void;
}) {
  const {
    games: gamesData,
    loading,
    loadMore,
    pagination,
    launchGame,
    searchGames,
    setProvider,
    provider,
  } = useSlots();
  const t = useTranslations('slots');
  const tCommon = useTranslations('common');
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchStr] = useDebounce(searchTerm, 500);
  const containerRef = useRef<HTMLDivElement>(null);
  const slotProviders = useMemo(
    () => menus[0]?.subMenu?.slice(0, -1) || [],
    [],
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    searchGames(searchStr);
  }, [searchGames, searchStr]);

  return (
    <div className="text-white pt-[106px] overflow-x-hidden md:flex hidden flex-col" 
    >
      <div className=""
    style={{ backgroundImage: "url('/asset/images/bg_game_tab.png')", backgroundSize: 'cover', backgroundPosition: 'center bottom' }}
      >
      <div className="flex-1 w-2/3 mx-auto" >
        <div className="mt-15 mb-6 w-full flex items-center justify-between gap-4">
          <div className="relative w-[174px]" ref={containerRef}>
            <button
              className="flex items-center justify-between gap-2 px-3 h-[44px] w-full rounded-lg border border-[#0095E6] bg-[#B8E4F4] cursor-pointer transition-colors"
              onClick={() => setOpen((v) => !v)}>
              <span className="flex items-center w-full justify-center">
                {'icon' in provider && provider.icon ? (
                  <Image
                    src={provider.logo || provider.icon}
                    alt={provider.label || ''}
                    height={40}
                    width={40}
                    className="w-18 h-10 object-contain pointer-events-none scale-125"
                  />
                ) : (
                  <span className="text-sm text-black truncate">
                    {provider.label || provider.key}
                  </span>
                )}
              </span>
              <FaChevronDown
                className={cn(
                  'w-3 h-3 text-[#919191] transition-transform duration-200',
                  open && 'rotate-180',
                )}
              />
            </button>

            {open && (
              <div className="absolute left-0 mt-2 w-full rounded-lg bg-[#fff] shadow-[0_4px_20px_rgba(0,0,0,0.25)] z-30 overflow-hidden overflow-y-auto no-scrollbar">
                {slotProviders.map((tab: any) => (
                  <button
                    key={tab.key}
                    className={cn(
                      'flex cursor-pointer items-center justify-center w-full px-3 py-2.5 transition-colors',
                      provider.key === tab.key
                        ? 'bg-[#B8E4F4]'
                        : 'hover:bg-[#ECF4FC]',
                      !tab?.providerId &&
                        'grayscale cursor-not-allowed opacity-50',
                    )}
                    onClick={() => {
                      if (!tab?.providerId) return;
                      setProvider(tab, searchTerm);
                      handleTabClick(tab);
                      setOpen(false);
                    }}>
                    {'icon' in tab && tab.icon ? (
                      <Image
                        src={tab.logo || tab.icon}
                        alt={tab.label || ''}
                        height={40}
                        width={40}
                        className="w-18 h-10 object-contain pointer-events-none scale-125"
                      />
                    ) : (
                      <span className="text-sm text-white truncate">
                        {tab.label || tab.key}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="w-full max-w-[410px]">
            <Input
              placeholder={tCommon('searchGames')}
              variant="border"
              icon={<RiSearchLine className="text-[#8C8C8C] w-4 h-4" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              showIconClose={false}
              className="!h-[44px] bg-[#fff] border border-[#F2F2F2] !placeholder:text-[#919191]"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-6 md:grid-cols-4 gap-4 md:mb-10">
          {(provider.providerId ? gamesData : games).length === 0 && loading
            ? Array.from({ length: 16 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-full rounded-lg bg-[#00A6FF] flex flex-col p-[10px] pb-2 gap-2 animate-pulse">
                  <div className="w-full aspect-square rounded-lg bg-[#00A6FF]" />
                  <div className="h-4 w-3/4 rounded bg-[#00A6FF]" />
                </div>
              ))
            : (provider.providerId ? gamesData : games).map((game, idx) => (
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
              onClick={() => loadMore()}
              variant="solid-blue"
              className="px-4 text-white font-medium !hover:shadow-none">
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
