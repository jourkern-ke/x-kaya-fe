'use client';

import React from 'react';
import QuickGameDesktop from './components/QuickGameDesktop';
import QuickGameMobile from './components/QuickGameMobile';
import { useIsMobile } from '../components/login/useIsMobile';

export default function QuickGamePage() {
  const isMobile = useIsMobile();
  return <>{!isMobile ? <QuickGameDesktop /> : <QuickGameMobile />}</>;
}
