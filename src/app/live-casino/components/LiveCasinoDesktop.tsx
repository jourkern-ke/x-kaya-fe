'use client';
import React from 'react';
import Image from 'next/image';
import Footer from '@/app/components/Footer';
import useLaunchGame from '../logic/useLaunchGame';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function LiveCasinoDesktop({
  liveCasinos,
}: {
  liveCasinos: any[];
}) {
  const { launchMenuGame } = useLaunchGame();
  const router = useRouter();
  const desktopButtonByKey: Record<string, string> = {
    sexy: '/asset/live_casino/sexy_desktop_btn.png',
    pragmatic: '/asset/live_casino/prag_desktop_btn.png',
    ion: '/asset/live_casino/ion_desktop_btn.png',
    sagaming: '/asset/live_casino/sa_desktop_btn.png',
    biggaming: '/asset/live_casino/big_desktop_btn.png',
  };

  const providerItems = liveCasinos.filter((item) =>
    ['sexy', 'pragmatic', 'ion', 'sagaming', 'biggaming'].includes(item.key)
  );

  return (
    <div className="min-h-screen bg-black text-white pt-[106px] md:block hidden  overflow-x-hidden">
      {/* Main Content */}
      <div
        className="relative h-[32.5556vw] max-h-[640px] min-h-[460px] overflow-hidden"
        style={{
          backgroundImage: "url('/asset/images/bg_game_tab.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}>
        <div className="relative z-10 w-[75vw] max-w-[1320px] h-full mx-auto flex items-center justify-center">
          {/* Sports Providers Grid */}
          <div className="grid grid-cols-6 gap-x-[clamp(5px,10.7vw,205px)] overflow-visible">
            {providerItems.map((item, index) => (
              <div
                key={index}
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
                  'relative group overflow-visible flex flex-col items-center justify-between transition-all duration-300 ease-in-out cursor-pointer col-span-2 justify-self-center',
                  !item.providerId && 'grayscale cursor-not-allowed opacity-50'
                )}
                style={
                  index === 3
                    ? {
                        gridColumn: '2 / span 2',
                        width: 'min(12.4479vw, 239px)',
                        height: 'min(16.25vw, 312px)',
                        transform: 'translateY(clamp(-90px,-4.6vw,-50px))',
                      }
                    : index === 4
                      ? {
                          gridColumn: '4 / span 2',
                          width: 'min(12.4479vw, 239px)',
                          height: 'min(16.25vw, 312px)',
                          transform: 'translateY(clamp(-90px,-4.6vw,-50px))',
                        }
                      : {
                          width: 'min(12.4479vw, 239px)',
                          height: 'min(16.25vw, 312px)',
                        }
                }>
                <div className="relative w-full h-full overflow-visible">
                  <Image
                    src={
                      desktopButtonByKey[item.key] ||
                      item.button_desktop ||
                      item.button ||
                      item.icon
                    }
                    alt={item.key}
                    fill
                    className={cn(
                      'object-contain transition-opacity duration-[300ms] ease-linear',
                      item.button_desktop_hover ? 'group-hover:opacity-0' : ''
                    )}
                  />
                  {item.button_desktop_hover && (
                    <Image
                      src={item.button_desktop_hover}
                      alt={`${item.key} hover`}
                      fill
                      className="object-contain overflow-visible opacity-0 scale-115 group-hover:opacity-100 transition-all duration-[300ms] ease-linear"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
