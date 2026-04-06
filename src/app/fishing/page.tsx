'use client';
import React from 'react';
import FishingDesktop from './components/FishingDesktop';
import FishingMobile from './components/FishingMobile';
import { useIsMobile } from '../components/login/useIsMobile';

export default function FishingPage() {
  const isMobile = useIsMobile();

  return <>{!isMobile ? <FishingDesktop /> : <FishingMobile />}</>;
}
