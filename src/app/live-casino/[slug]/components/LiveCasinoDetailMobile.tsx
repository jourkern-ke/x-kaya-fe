'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Input from '@/app/components/Input';
import { RiSearchLine } from 'react-icons/ri';
import { useParams, useRouter } from 'next/navigation';
import useLiveCasinoDetail from '../logic/useLiveCasinoDetail';
import { menus } from '@/app/utils/menu';
import Button from '@/app/components/Button';
import { useDebounce } from 'use-debounce';
import { useTranslations } from 'next-intl';

export default function LiveCasinoDetailMobile() {
  const router = useRouter();
  const params = useParams();
  const {
    games,
    loading,
    loadMore,
    pagination,
    launchGame,
    searchGames,
    setProvider,
  } = useLiveCasinoDetail();
  const t = useTranslations('slots');
  const tCommon = useTranslations('common');

  const slug = params.slug as string;

  const currentCasino = menus[1]?.subMenu?.find(
    (casino) => casino.key === slug
  );

  const [searchTerm, setSearchTerm] = useState('');

  const [searchStr] = useDebounce(searchTerm, 500);

  useEffect(() => {
    searchGames(searchStr);
  }, [searchStr]);

  useEffect(() => {
    setProvider(currentCasino);
  }, [currentCasino]);

  return (
    <>
      <div className="w-full sticky top-[88px] z-10 p-3 bg-black">
        <Input
          placeholder={tCommon('searchGames')}
          variant="border"
          icon={<RiSearchLine className="text-[#464646] w-4 h-4 " />}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          showIconClose={false}
          className="!h-[36px] bg-[#262626] border border-[#8C8C8C] !placeholder:text-[#464646]"
        />
      </div>

      <div className="grid grid-cols-3 gap-2 px-3 pb-5">
        {games.map((game, index) => (
          <div
            key={index}
            onClick={() => {
              launchGame(game.id);
            }}
            className="flex flex-col items-center bg-black-850 rounded-lg border-none border-gold-100 transition-all shadow-lg overflow-hidden p-2 cursor-pointer hover:shadow-xl">
            <div className="relative w-full aspect-square">
              {game.imageUrl && game.imageUrl.trim() ? (
                <Image
                  src={game.imageUrl}
                  alt={game.name}
                  fill
                  className="object-cover"
                  priority={index < 12}
                />
              ) : null}
            </div>
            <div className="w-full text-start pt-2 text-white font-semibold text-sm border-t border-[#222]">
              {game.name}
            </div>
          </div>
        ))}
      </div>

      {pagination.totalPages > pagination.page && (
        <div className="flex justify-center mb-10">
          <Button
            onClick={loadMore}
            variant="solid-blue" 
            className="px-4 text-white font-medium">
            {t('loadMore')}
          </Button>
        </div>
      )}
    </>
  );
}
