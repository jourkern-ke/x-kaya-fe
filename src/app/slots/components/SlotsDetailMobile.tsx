'use client';
import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Input from '@/app/components/Input';
import { RiSearchLine } from 'react-icons/ri';
import { IoIosArrowDown } from 'react-icons/io';
import { useSlotsProviderStore } from '@/app/zustand/slotsProviderStore';
import { menus } from '@/app/utils/menu';
import { IoClose } from 'react-icons/io5';
import Button from '@/app/components/Button';
import { useTranslations } from 'next-intl';

export default function SlotsDetailMobile({
  games,
  handleTabClick,
}: {
  games: any[];
  handleTabClick: (tab: any) => void;
}) {
  const router = useRouter();
  const { provider, setProvider } = useSlotsProviderStore();
  const t = useTranslations('slots');

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);

  const slotsProviders = menus[0]?.subMenu || [];

  const filteredGames = useMemo(() => {
    if (!searchTerm) return games;
    return games.filter((game) =>
      game.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [games, searchTerm]);

  return (
    <>
      <div className="pb-3 pt-5 md:hidden flex flex-col gap-2">
        <div className="grid gap-2 grid-cols-2">
          <div className="col-span-1">
            <Input
              placeholder="Search"
              variant="border"
              icon={<RiSearchLine className="text-gray-400 w-5 h-5 " />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              showIconClose={false}
              className="!py-2 bg-transparent"
            />
          </div>

          <div className="relative col-span-1">
            <div
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-[#FDD2500D] border-[#CC98294D]  cursor-pointer min-w-[100px] h-[42px]">
              <div className="text-[#FFF29C] text-sm font-medium flex-1 flex truncate">
                {provider.label}
              </div>
              <IoIosArrowDown className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {filteredGames.map((game, index) => (
            <div
              key={index}
              className="flex flex-col items-center border-none border-gold-100 transition-all shadow-lg overflow-hidden cursor-pointer hover:shadow-xl">
              <div className="relative w-full aspect-square">
                <Image
                  src={game.image}
                  alt={game.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-full text-start pt-1 text-white font-semibold text-[8px] border-t border-[#222] font-orbitron">
                {game.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-200 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setShowModal(false)}
          />

          <div className="relative bg-[#1a1a1a] border-t-[1px] border-[#464646] w-full max-h-[70vh] rounded-t-2xl overflow-hidden animate-slide-up py-5 pb-10 px-4 gap-5 flex flex-col">
            <div className="flex items-center justify-between ">
              <h3 className="text-[#FFF29C] text-base font-bold">
                {t('selectProvider')}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-white">
                <IoClose className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(70vh-80px)]">
              <div className="grid grid-cols-3 gap-4">
                {slotsProviders.map((providerItem) => (
                  <div className="col-span-1 w-full" key={providerItem.key}>
                    <Button
                      key={providerItem.key}
                      variant={
                        provider.key === providerItem.key
                          ? 'outline-third'
                          : 'border-gray'
                      }
                      className={`!justify-center !w-full !h-[32px] !py-[5px]`}
                      onClick={() => handleTabClick(providerItem)}>
                      {'logo' in providerItem && providerItem.logo ? (
                        <Image
                          src={providerItem.logo as string}
                          alt={providerItem.key.toString()}
                          height={31}
                          width={74}
                          className="w-auto h-[22px] object-scale-down pointer-events-none"
                        />
                      ) : null}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
