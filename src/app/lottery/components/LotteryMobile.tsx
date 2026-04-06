'use client';
import React from 'react';
import useLaunchGame from '@/app/hooks/useLaunchGame';
import LotteryCard from './LotteryCard';

export default function LotteryMobile({ lotteryList }: { lotteryList: any[] }) {
  const { launchGame } = useLaunchGame();

  return (
    <div className=" gap-3 md:hidden py-3 px-3 bg-[#004266] min-h-screen">
      <div className="group relative w-full grid grid-cols-1">
        {lotteryList.map((lottery: any, index) => (
          <LotteryCard
            isMobile
            key={index}
            item={lottery}
            onClick={() => launchGame(lottery.gameId || lottery?.providerId)}
          />
        ))}
      </div>
    </div>
  );
}
