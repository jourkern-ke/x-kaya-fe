'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import useLaunchGame from '../logic/useLaunchGame';
import { cn } from '@/lib/utils';

export default function LiveCasinoMobile({
  liveCasinos,
}: {
  liveCasinos: any[];
}) {
  const { launchMenuGame } = useLaunchGame();
  const router = useRouter();
  return (
    <div className="p-3 pt-5 md:hidden block bg-[#004266]">
      <div className="grid grid-cols-2 gap-2">
        {liveCasinos.map((item) => (
          <div
            key={item.key}
            onClick={() => {
              if (item.providerId) {
                if (item.haveDetail) {
                  router.push(`/live-casino/${item.key}`);
                } else {
                  launchMenuGame(item);
                }
              }
            }}
            className={cn(
              'relative cursor-pointer group overflow-visible flex flex-col items-center justify-between transition-all duration-100 ',
              !item.providerId && 'grayscale cursor-not-allowed opacity-50'
            )}>
            <Image
              src={item.icon}
              alt={item.key}
              width={417}
              height={418}
              className="flex object-cover w-full h-auto rounded-[5px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
