'use client';

import React from 'react';
import LotteryDesktop from './components/LotteryDesktop';
import LotteryMobile from './components/LotteryMobile';
import { GAME_PROVIDER_ID } from '../utils/constants';
import { menus } from '../utils/menu';

export default function LotteryPage() {
  const itemLottery = menus?.find((f) => f?.key === 'lottery');
  return (
    <>
      <LotteryDesktop lotteryList={itemLottery?.subMenu || []} />
      <LotteryMobile lotteryList={itemLottery?.subMenu || []} />
    </>
  );
}
