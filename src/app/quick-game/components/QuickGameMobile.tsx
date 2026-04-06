"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Input from "@/app/components/Input";
import { RiSearchLine } from "react-icons/ri";
import { menus } from "@/app/utils/menu";
import { cn } from "@/lib/utils";
import GameMobileCard from "@/app/home/components/GameMobileCard";
import { useIsMobile } from "@/app/components/login/useIsMobile";
import useQuickGame from "../logic/useQuickGame";
import { useDebounce } from 'use-debounce';
import { useTranslations } from "next-intl";

export default function QuickGameMobile() {
  const { launchGame, games, searchGames, loading } = useQuickGame()
  const [searchTerm, setSearchTerm] = useState("");
  const isMobile = useIsMobile();
  const tCommon = useTranslations('common');

  const slotsProviders = menus[menus?.length - 2]?.subMenu || [];

  const [searchStr] = useDebounce(searchTerm, 500);

  useEffect(() => {
    searchGames(searchStr);
  }, [searchStr]);

  if (!isMobile) return <></>

  return (
    <>
      <div className="w-full sticky top-[88px] z-10 p-3 bg-[#034369]">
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

      <div className="!w-full flex gap-3 relative px-3 bg-[#034369]">
        <div className="flex flex-col gap-2 w-[66px] sticky top-[148px] z-[10] h-[calc(100vh-280px)] overflow-y-auto no-scrollbar">
          {slotsProviders.map((providerItem, index) => (
            <div className="h-[45px] w-full" key={providerItem.key}>
              <button
                key={providerItem.key}
                className={cn(`flex items-center justify-center !w-full !h-[45px]  px-[8px] rounded-[4px]`, index === 0 ? 'bg-[#000] border border-[#0085CC]' : 'bg-[#fff] border border-[#EBEBEB] ')}
              >
                {"logo" in providerItem && providerItem.logo ? (
                  <Image
                    src={providerItem.logo as string}
                    alt={providerItem.key.toString()}
                    height={31}
                    width={74}
                    className="w-auto h-[22px] object-scale-down"
                  />
                ) : null}
              </button>
            </div>
          ))}
          <button
            className={cn(`flex items-center justify-center text-center text-[10px] text-[#FFFFFF5A] font-orbitron !w-full h-[45px] px-[8px] rounded-[4px] bg-[#FFFFFF1A] border-[#FFFFFF1A] border border-dashed`)}
          >
            Coming soon
          </button>
        </div>
        <div className="flex flex-1">
          <div className=" grid grid-cols-3 gap-2 w-full h-fit pb-3">
            {games.length === 0 && loading
              ? Array.from({ length: 9 }).map((_, idx) => (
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
                    onClick={() => launchGame(game.id)}
                    priority={index < 9}
                  />
                ))}
          </div>
        </div>

      </div>
    </>
  );
}
