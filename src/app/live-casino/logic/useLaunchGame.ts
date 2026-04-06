'use client';

import { useIsMobile } from '@/app/components/login/useIsMobile';
import { useAuthAction } from '@/app/hooks/useAuthAction';
import { gameAPI } from '@/app/services/game';
import { useState } from 'react';
import { toastCustom } from '@/app/components/toast/custom';
import { preOpenTab, navigateTab, closeTab } from '@/lib/utils';

function useLaunchGame() {
  const { executeAuthAction, setLoadingGlobal } = useAuthAction();
  const isMobile = useIsMobile();
  const [loading, setLoading] = useState(false);

  const launchGame = async (game: any) => {
    try {
      setLoadingGlobal(true);
      const gameData = await gameAPI.launchGame({
        gameId: game.gameId,
        gameTableId: game.gameTableId,
        isMobile: isMobile,
      });
      setLoadingGlobal(false);

      return gameData.data.url;
    } catch (error: any) {
      const errorCode = error?.response?.data?.code;
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        'Something went wrong';
      toastCustom.error(errorCode ? `${errorMessage}` : errorMessage);
      setLoadingGlobal(false);
      return '';
    }
  };

  const launchMenuGame = async (game: any) => {
    if (loading) return;
    setLoading(true);
    const newTab = preOpenTab();
    executeAuthAction(async () => {
      try {
        setLoadingGlobal(true);
        const gameData = await gameAPI.launchMenuGame({
          providerId: game?.providerId || game?.gameId,
        });
        navigateTab(newTab, gameData.data.url);
        setLoadingGlobal(false);
      } catch (error: any) {
        closeTab(newTab);
        const errorCode = error?.response?.data?.code;
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          'Something went wrong';
        toastCustom.error(errorCode ? `${errorMessage}` : errorMessage);
        setLoadingGlobal(false);
      }
    });
    setLoading(false);
  };

  return {
    launchGame,
    launchMenuGame,
  };
}

export default useLaunchGame;
