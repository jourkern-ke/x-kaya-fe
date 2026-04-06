'use client';

// import React from 'react';  
// import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Modal from '@/app/components/dialog/Modal';
import TextGradient from '@/app/components/TextGradient';
import Button from '@/app/components/Button';
// import { Promotion } from '@/app/services/bank/types';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/providers/AuthProvider';
// import { formatNumber } from '@/app/utils/format';

interface PromotionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  promotion: any;
}

export default function PromotionDetailModal({
  isOpen,
  onClose,
  promotion,
}: PromotionDetailModalProps) {
  const t = useTranslations('aboutUs.promotion');
  const router = useRouter();
  const { userInfo } = useAuth();

  if (!promotion) return null;

  return (
    <Modal
      open={isOpen}
      handleOpen={(open) => !open && onClose()}
      className="w-full p-0 m-0"
      isMobileFullScreen={false}>
      <div className="w-full h-full p-5 flex flex-col rounded-2xl"
        style={{
        background: 'linear-gradient(0deg, #B8E4F4, #F2F2F2), radial-gradient(73.7% 40.53% at 50.13% 100%, #B8E4F4 0%, #F2F2F2 100%)',
        backgroundPosition: 'bottom',
      }}
>
      <div className="grid-cols-1 grid gap-2 max-w-2xl">
        <div className="flex flex-col gap-2 col-span-1">
          <div className="w-full truncate">
            <span
              className="text-xl font-bold uppercase"
              style={{
                background: 'linear-gradient(90deg, #0095E6 6.47%, #006094 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
              {promotion?.name}
            </span>
          </div>
        </div>
        <div className="col-span-1">
          <img
            src={promotion?.bannerUrl}
            alt={promotion?.id}
            className="w-full h-auto object-cover rounded-[8px]"
          />
        </div>
      </div>
      <div className=" flex-1 rounded-lg overflow-y-scroll flex flex-col gap-4 max-w-2xl h-full no-scrollbar mt-3">
        <div className="bg-white/60 text-[#333] p-[14px] text-xs rounded-lg font-normal">
          <div className="space-y-4 text-sm">
            <div
              className="text-[#333] leading-relaxed space-y-4 [&_h3_strong]:text-[#0095E6] [&_h3]:text-[#0095E6] [&_h3]:font-bold [&_p_strong]:text-[#0095E6] [&_li_strong]:text-[#333]"
              dangerouslySetInnerHTML={{ __html: promotion?.content }}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center max-w-2xl relative items-center py-4 rounded-2xl">
        <Button
          onClick={() => {
            onClose();
            if (userInfo) {
              router.push('/user-info?tab=deposit&method=bank');
            } else {
              router.push('/login');
            }
          }}
          variant="solid-blue"
          className="px-6">
          Deposit
        </Button>
      </div>
      </div>
    </Modal>
  );
}
