"use client";

import React from "react";
import CockFightCard from "./CockFightCard";
import Footer from "@/app/components/Footer";
import useLaunchGame from "@/app/hooks/useLaunchGame";


export default function CockFightDesktop({ data }: { data: any[] }) {
  const { launchGame } = useLaunchGame();

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white pt-[106px] md:flex hidden flex-col">
      <div className="relative grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-[24px] my-[60px] w-2/3 mx-auto">
        {data.map((item, index) =>
          <CockFightCard key={index} item={item} onClick={() => {
            launchGame(item.gameId);
          }} />
        )}
      </div>
      <Footer />
    </div>
  );
}


