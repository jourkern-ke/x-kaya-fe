'use client';

import { useTranslations } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import React from 'react';
import Button from '@/app/components/Button';
import HeaderTitleMobile from '@/app/components/HeaderTitleMobile';
import { useAuth } from '@/app/providers/AuthProvider';
import { useIsMobile } from '@/app/components/login/useIsMobile';
import usePromotionDetail from '../hooks/usePromotionDetail';

export default function PromotionDetailPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const { promotion, isLoading } = usePromotionDetail(slug);
  const { userInfo } = useAuth();
  const isMobile = useIsMobile();
  const t = useTranslations('aboutUs.promotion');

  if (isLoading) return null;
  if (!promotion) return null;
  if (!isMobile) return <></>;

  return (
    <>
      <HeaderTitleMobile title={promotion?.name} backUrl="/promotion" />
      <div className=" flex-1 rounded-lg overflow-y-scroll flex flex-col gap-4 max-w-2xl h-full no-scrollbar pt-[24px] px-6 pb-[12px]">
        <div className="w-full mb-2">
          <img
            src={promotion?.bannerUrl}
            alt={promotion?.name}
            className="w-full h-auto object-cover rounded-[8px]"
          />
        </div>
        <div className="mb-6 bg-[#0000004D] text-[#F4F4F4] text-xs rounded-lg font-normal space-y-2">
          <div
            className="text-[#F4F4F4] leading-relaxed space-y-4  [&_h3_strong]:text-white [&_h3]:text-[#FFF29C] [&_h3]:font-bold [&_p_strong]:text-[#FFF29C]   [&_li_strong]:text-white"
            dangerouslySetInnerHTML={{ __html: promotion?.content }}
          />
        </div>
      </div>
      <div className="flex justify-center items-center py-4">
        <Button
          onClick={() => {
            if (userInfo) {
              router.push('/deposit');
            } else {
              router.push('/login');
            }
          }}
          variant="primary"
          className="px-6">
          Deposit
        </Button>
      </div>
    </>
  );
}
