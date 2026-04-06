'use client';
import React from 'react';
import Image from 'next/image';
import Footer from '@/app/components/Footer';
import { menus } from '@/app/utils/menu';
import useLaunchGameSport from '../logic/useLaunchGameSport';
import { cn } from '@/app/utils/utils';

export default function SportDesktop() {
  const sportProviders = menus[2]?.subMenu as any;
  const { launchGameSport } = useLaunchGameSport();

  return (
    <div className="min-h-screen text-white  hidden md:block  overflow-x-hidden">
      <div
        className="flex-1"
        style={{
          backgroundImage: "url('/asset/images/bg_game_tab.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}>
      <div
        className=" relative"
        // style={{
        //   backgroundImage:
        //     'url(https://cdn-du.testingsystem.xyz/asset/sport/bg_sport.webp)',
        //   backgroundSize: '100% auto',
        //   backgroundPosition: 'top',  
        //   backgroundRepeat: 'no-repeat',
        // }}
        >
        <div className="relative z-10 w-2/3 mx-auto pb-[5px] pt-[80px]">
          <div className="flex flex-wrap justify-center gap-6">
            {sportProviders.map((provider: any) => (
              <div
                key={provider.key}
                onClick={() => {
                  if (provider.providerId) {
                    launchGameSport(provider.providerId);
                  }
                }}
                className={cn(
                  'group/item relative w-[clamp(150px,10vw,192px)] h-[clamp(363px,24.25vw,466px)] cursor-pointer transition-all duration-300 ease-in-out',
                  !provider.providerId &&
                    'grayscale cursor-not-allowed opacity-50'
                )}>
                <div className="relative w-full h-full">
                  <Image
                    src={provider.button_desktop || provider.button || provider.icon}
                    alt={provider.key}
                    fill
                    className={cn(
                      'object-contain transition-opacity duration-300',
                      provider.button_desktop_hover ? 'group-hover/item:opacity-0' : '',
                    )}
                  />
                  {provider.button_desktop_hover && (
                    <Image
                      src={provider.button_desktop_hover}
                      alt={`${provider.key} hover`}
                      fill
                      className="object-contain opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
}
