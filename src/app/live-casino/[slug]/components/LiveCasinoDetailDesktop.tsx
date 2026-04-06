"use client";
import Button from "@/app/components/Button";
import Footer from "@/app/components/Footer";
import QuickGameCard from "@/app/quick-game/components/QuickGameCard";
import { menus } from "@/app/utils/menu";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import useLiveCasinoDetail from "../logic/useLiveCasinoDetail";
import { useTranslations } from "next-intl";

export default function LiveCasinoDetailDesktop() {
    const params = useParams();
    const { games,loading,loadMore,pagination,launchGame,provider,setProvider } = useLiveCasinoDetail();
    const t = useTranslations("slots");

    const slug = params.slug as string;
    const currentCasino = menus[1]?.subMenu?.find(casino => casino.key === slug);

    useEffect(() => {
      setProvider(currentCasino)
    }, [currentCasino]);
  
  return (
   <div className="min-h-screen bg-black text-white pt-[106px]  overflow-x-hidden md:flex hidden flex-col">
      <div className="flex-1 w-2/3 mx-auto">
        <div className="grid lg:grid-cols-6 md:grid-cols-4 2xl:gap-6 gap-4 md:mb-10 mt-8">
          {games.map((game, idx) => (
            <QuickGameCard
              key={idx}
              item={game}
              onClick={launchGame}
              priority={idx < 12}
            />
          ))}
        </div>
       {pagination.totalPages>pagination.page&&!loading&& <div className="flex justify-center mb-10">
          <Button onClick={loadMore} variant="solid-blue" className="px-4 text-white font-medium">
            {t("loadMore")}
          </Button>
        </div>}
      </div>
      <Footer />
    </div>
  );
}