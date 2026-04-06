'use client';

import PromotionDesktop from './components/PromotionDesktop';
import PromotionMobile from './components/PromotionMobile';
import usePromotionContents from './hooks/usePromotionContents';

export default function PromotionPage() {
  const { promotionContents, isLoading } = usePromotionContents();

  return (
    <>
      <PromotionDesktop promotionContents={promotionContents} isLoading={isLoading} />
      <PromotionMobile promotionContents={promotionContents} isLoading={isLoading} />
    </>
  );
}
