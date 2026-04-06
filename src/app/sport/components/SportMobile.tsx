'use client';
import React from 'react';
import Image from 'next/image';
import { menus } from '@/app/utils/menu';
import useLaunchGameSport from '../logic/useLaunchGameSport';
import { cn } from '@/app/utils/utils';

export default function SportMobile() {
  const sportProviders = menus[2]?.subMenu as any;
  const { launchGameSport } = useLaunchGameSport();

  return (
    <div className="grid md:hidden grid-cols-2 gap-2 p-3">
      {sportProviders.map((provider: any) => (
        <div
          key={provider.key}
          onClick={() => {
            if (provider.providerId) {
              launchGameSport(provider.providerId);
            }
          }}
          className={cn(
            'relative cursor-pointer overflow-hidden rounded-[5px] transition-all duration-300',
            !provider.providerId && 'grayscale opacity-50'
          )}>
          <Image
            src={provider.icon}
            alt={provider.label}
            width={556}
            height={637}
            className="w-fit h-fit object-cover rounded-[5px]"
          />
        </div>
      ))}
    </div>
  );
}
