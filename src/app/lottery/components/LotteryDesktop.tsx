'use client';
import React from 'react';
import Footer from '@/app/components/Footer';
import LotteryCard from './LotteryCard';
import useLaunchGame from '@/app/hooks/useLaunchGame';

const MOCK_LOTTERY_DATA = [
  { gameId: 'lottery-1', providerId: 'LIVE', label: 'ICON GAMING LIVE', image: '/asset/lottery/lottery_items.png' },
  { gameId: 'lottery-2', providerId: 'TOGEL-HK', label: 'Togel Hongkong', image: '/asset/lottery/lottery_items.png' },
  { gameId: 'lottery-3', providerId: 'TOGEL-SGP', label: 'Togel Singapore', image: '/asset/lottery/lottery_items.png' },
  { gameId: 'lottery-4', providerId: 'TOGEL-SD', label: 'Togel Sydney', image: '/asset/lottery/lottery_items.png' },
  { gameId: 'lottery-5', providerId: 'TOGEL-MC', label: 'Togel Macau', image: '/asset/lottery/lottery_items.png' },
  { gameId: 'lottery-6', providerId: 'TOGEL-JP', label: 'Togel Japan', image: '/asset/lottery/lottery_items.png' },
];

export default function LotteryDesktop({
  lotteryList,
}: {
  lotteryList: any[];
}) {
  const { launchGame } = useLaunchGame();
  const hasImages = lotteryList.some((item) => item.image?.trim());
  const displayList = hasImages ? lotteryList : MOCK_LOTTERY_DATA;

  return (
    <div className="hidden md:block bg-black overflow-visible no-scrollbar">
      <div
        className="relative overflow-visible"
        style={{
          backgroundImage: "url('/asset/images/bg_game_tab.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}>
        <div className="md:w-2/3 w-full mx-auto text-white md:pt-[106px] pt-[64px] md:flex hidden overflow-visible flex-col">
          <div className="w-full max-w-6xl mx-auto px-4 py-8 overflow-visible">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 font-medium overflow-visible">
              {displayList.map((lottery: any, index) => (
                <LotteryCard
                  key={index}
                  item={lottery}
                  onClick={() => launchGame(lottery.gameId || lottery?.providerId)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer isSlow={true} />
    </div>
  );
}
