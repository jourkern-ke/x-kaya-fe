"use client";
import React from "react";
import Footer from "@/app/components/Footer";
import Button from "@/app/components/Button";
import QuickGameCard from "./QuickGameCard";
import useQuickGame from "../logic/useQuickGame";
import { useTranslations } from "next-intl";

export default function QuickGameDesktop() {
  const { launchGame, games, loading, loadMore, hasMore } = useQuickGame();
  const t = useTranslations('slots');

  return (
    <div className="min-h-screen overflow-x-hidden text-white pt-[106px] hidden md:flex flex-col">
      <div
        className="flex-1"
        style={{
          backgroundImage: "url('/asset/images/bg_game_tab.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}>
      <div className="relative grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 2xl:gap-[24px] gap-4 my-[60px] w-2/3 mx-auto">
        {games.length === 0 && loading
          ? Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className="w-full rounded-lg bg-black-850 flex flex-col p-[10px] pb-2 gap-2 animate-pulse">
                <div className="w-full aspect-square rounded-lg bg-[#2a2a2a]" />
                <div className="h-4 w-3/4 rounded bg-[#2a2a2a]" />
              </div>
            ))
          : [...games].map((item, index) => (
              <QuickGameCard
                key={index}
                item={item}
                onClick={launchGame}
                priority={index < 12}
              />
            ))}
      </div>

      {hasMore && !loading && (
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
      <Footer />
    </div>
  );
}