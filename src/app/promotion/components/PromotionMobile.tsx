'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { cn } from '@/app/utils/utils';
import TextGradient from '@/app/components/TextGradient';

interface PromotionMobileProps {
  promotionContents: any[];
  isLoading?: boolean;
}

const MOCK_PROMOTIONS = [
  {
    id: 'mock-1',
    name: 'Mega Gacor Weekend',
    bannerUrl: '/asset/banner/mega_gacor_mobile.png',
    status: 1,
  },
  {
    id: 'mock-2',
    name: 'Phan Hoi Ngay',
    bannerUrl: '/asset/banner/mega_gacor_mobile.png',
    status: 1,
  },
  {
    id: 'mock-3',
    name: 'Lottery Bonus Event',
    bannerUrl: '/asset/lottery/lotterybanner.png',
    status: 1,
  },
];

export default function PromotionMobile({
  promotionContents,
  isLoading,
}: PromotionMobileProps) {
  const router = useRouter();
  const promotionList =
    promotionContents.length > 0 ? promotionContents : MOCK_PROMOTIONS;

  return (
    <div className="w-full text-white pt-[88px] flex md:hidden flex-col p-3 items-start">
      {promotionContents.length === 0 && isLoading ? (
        <div className="grid grid-cols-1 gap-4 font-medium w-full">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="w-full rounded-[6px] animate-pulse">
              <div className="w-full aspect-[604/188] rounded-[6px] bg-[#2a2a2a]" />
            </div>
          ))}
        </div>
      ) : promotionList.length === 0 ? (
        <div className="flex flex-col items-center justify-center w-full py-16 text-center text-gray-400">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M17.5 0L17.3727 1.01797C17.3093 1.52418 17.0964 1.99999 16.7611 2.38452C16.4258 2.76905 15.9835 3.04482 15.4906 3.17656C14.6208 3.43578 13.3917 3.09227 12.7844 2.24688L12.1648 1.42969L7.83516 3.92969L8.23516 4.87734C8.63984 5.83828 8.42344 6.94844 7.68594 7.68594C6.97062 8.38984 5.87992 8.64508 4.87734 8.23516L3.92969 7.83516L1.42969 12.1648L2.24688 12.7844C2.65334 13.0919 2.9589 13.5136 3.1245 13.9957C3.2901 14.4777 3.30822 14.9982 3.17656 15.4906C2.91891 16.4352 2.10609 17.2277 1.01797 17.3727L0 17.5V22.5L1.01797 22.6273C1.52418 22.6907 1.99999 22.9036 2.38452 23.2389C2.76905 23.5742 3.04482 24.0165 3.17656 24.5094C3.4357 25.3792 3.09227 26.6083 2.24688 27.2156L1.42969 27.8352L3.92969 32.1648L4.87734 31.7648C5.83828 31.3602 6.94844 31.5766 7.68594 32.3141C8.38984 33.0294 8.64508 34.1201 8.23516 35.1227L7.83516 36.0703L12.1648 38.5703L12.7844 37.7531C13.0919 37.3467 13.5136 37.0411 13.9957 36.8755C14.4777 36.7099 14.9982 36.6918 15.4906 36.8234C16.4352 37.0811 17.2277 37.8939 17.3727 38.982L17.5 40H20L21.7461 20.0003L20 0H17.5Z"
              fill="#9C9C9C"
            />
            <path
              d="M22.5 0L22.6273 1.01797C22.6907 1.52418 22.9036 1.99999 23.2389 2.38452C23.5742 2.76905 24.0165 3.04482 24.5094 3.17656C25.3792 3.43578 26.6083 3.09227 27.2156 2.24688L27.8352 1.42969L32.1648 3.92969L31.7648 4.87734C31.3602 5.83828 31.5766 6.94844 32.3141 7.68594C33.0294 8.38984 34.1201 8.64508 35.1227 8.23516L36.0703 7.83516L38.5703 12.1648L37.7531 12.7844C37.3467 13.0919 37.0411 13.5136 36.8755 13.9957C36.7099 14.4777 36.6918 14.9982 36.8234 15.4906C37.0811 16.4352 37.8939 17.2277 38.982 17.3727L40 17.5V22.5L38.982 22.6273C38.4758 22.6907 38 22.9036 37.6155 23.2389C37.231 23.5742 36.9552 24.0165 36.8234 24.5094C36.5643 25.3792 36.9077 26.6083 37.7531 27.2156L38.5703 27.8352L36.0703 32.1648L35.1227 31.7648C34.1617 31.3602 33.0516 31.5766 32.3141 32.3141C31.6102 33.0294 31.3549 34.1201 31.7648 35.1227L32.1648 36.0703L27.8352 38.5703L27.2156 37.7531C26.9081 37.3467 26.4864 37.0411 26.0043 36.8755C25.5223 36.7099 25.0018 36.6918 24.5094 36.8234C23.5648 37.0811 22.7723 37.8939 22.6273 38.982L22.5 40H20V0H22.5Z"
              fill="#9C9C9C"
            />
            <path
              d="M23.4924 19.9992L20.0002 30.9323L16.9721 33.0492C11.033 31.6773 6.60645 26.3555 6.60645 19.9992C6.60645 12.6016 12.6025 6.60547 20.0002 6.60547L23.09 18.4563L23.4924 19.9992Z"
              fill="#616161"
            />
            <path
              d="M33.3938 19.9992C33.3938 26.3555 28.9672 31.6773 23.0281 33.0492L20 30.9323V6.60547C27.3977 6.60547 33.3938 12.6016 33.3938 19.9992Z"
              fill="#616161"
            />
            <path
              d="M21.3791 26.6156L20 22.0398L16.9102 19.9758V13.1641C14.3094 14.3414 12.5 16.9594 12.5 20C12.5 23.0648 14.3383 25.6992 16.9719 26.8633V33.05C17.9453 33.275 18.9586 33.3937 20 33.3937L21.3791 26.6156Z"
              fill="#FDFAE5"
            />
            <path
              d="M27.5 20C27.5 23.0648 25.6617 25.6992 23.0281 26.8633V33.05C22.0547 33.275 21.0414 33.3937 20 33.3937V22.0398L23.0898 19.9758V13.1641C25.6906 14.3414 27.5 16.9594 27.5 20Z"
              fill="#FDFAE5"
            />
          </svg>
          <p className="mt-3 text-sm text-gray-400">
            Tidak Ada Penawaran Promosi
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 font-medium w-full pb-24">
          {promotionList.map((promo) =>
            promo ? (
              <div
                key={promo.id}
                onClick={() => {
                  if (promo?.status !== 0)
                    router.push(`/promotion/${promo.id}`);
                }}
                // className={cn(
                //   'relative group cursor-pointer transform transition-all duration-300 rounded-lg p-3 flex flex-col gap-2',
                //   { 'grayscale-100 cursor-not-allowed': promo?.status === 0 },
                // )}
                // style={{
                //   background:
                //     'linear-gradient(180deg, #A18948 -89.08%, #282828 52.73%)',
                // }}
                >
                <img
                  src={promo?.bannerUrl}
                  alt={promo?.name || ''}
                  className="w-full h-auto object-cover rounded-[6px]"
                />
                {/* <div className="w-full truncate text-gold-200">
                  <TextGradient className="text-xs font-bold ">
                    {promo?.name}
                  </TextGradient>
                </div> */}
              </div>
            ) : null,
          )}
        </div>
      )}
    </div>
  );
}
