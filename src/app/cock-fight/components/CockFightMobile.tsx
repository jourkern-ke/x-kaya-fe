'use client';

import useLaunchGame from '@/app/hooks/useLaunchGame';
import CockFightCard from './CockFightCard';

export default function CockFightMobile({ data }: { data: any[] }) {
  const { launchGame } = useLaunchGame();

  return (
    <div className="overflow-x-hidden md:hidden grid grid-cols-1 p-3">
      {data.map((item, index) => (
        <CockFightCard
          key={index}
          item={item}
          onClick={() => {
            launchGame(item.gameId);
          }}
          isMobile
        />
      ))}
    </div>
  );
}
