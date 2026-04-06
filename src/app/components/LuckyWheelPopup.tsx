'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function LuckyWheelPopup() {
  const router = useRouter();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const wasOnHomeRef = useRef(false);

  useEffect(() => {
    const isHome = pathname === '/home';

    if (!isHome) {
      wasOnHomeRef.current = false;
      setVisible(false);
      return;
    }

    // Show when user enters Home (initial entry or returning to Home).
    if (!wasOnHomeRef.current) {
      setVisible(true);
    }

    wasOnHomeRef.current = true;
  }, [pathname]);

  if (!visible || pathname !== '/home') return null;

  return (
    <div
      className="fixed inset-0 z-[800] flex items-center justify-center bg-black/55 px-4"
      onClick={() => {
        setVisible(false);
      }}
    >
      <div
        className="relative w-fit max-w-[560px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            setVisible(false);
          }}
          className="absolute left-1/2 -translate-x-1/2 -bottom-[50px] z-20 h-10 w-10 md:h-6 md:w-6 rounded-full bg-white text-gray-900 text-lg leading-none cursor-pointer md:left-auto md:translate-x-0 md:bottom-auto md:top-25 md:right-22"
          aria-label="Close popup"
        >
          ×
        </button>

        <Image
          src="https://cdn-du.testingsystem.xyz/asset/minigame/popup_minigame.png"
          alt="Lucky wheel popup"
          width={417}
          height={516}
          className="h-auto w-fit"
          priority
        />
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 z-10">
          <button
            type="button"
            onClick={() => {
              setVisible(false);
              router.push('/lucky-wheel');
            }}
            className="cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-1"
            aria-label="Go to lucky wheel"
          >
            <Image
              src="/asset/minigame/button_popup.png"
              alt="Start lucky wheel"
              width={246}
              height={64}
              className="h-auto w-[210px] md:w-[246px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
