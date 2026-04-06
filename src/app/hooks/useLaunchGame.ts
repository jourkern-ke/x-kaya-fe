'use client';
import { useAuthAction } from '@/app/hooks/useAuthAction';
import { gameAPI } from '@/app/services/game';
import { toastCustom } from '@/app/components/toast/custom';
import { preOpenTab, navigateTab, closeTab } from '@/lib/utils';

function useLaunchGame() {
  const { executeAuthAction, setLoadingGlobal } = useAuthAction();
  const launchGame = async (gameId: string) => {
    const newTab = preOpenTab();
    executeAuthAction(async () => {
      try {
        setLoadingGlobal(true);
        const gameData = await gameAPI.launchGame({
          gameId: gameId,
        });

        const urlGame = gameData.data.url;
        if (urlGame?.includes('base64')) {
          const html = atob(urlGame.split(',')[1]); // remove "data:text/html;base64,"
          const blob = new Blob([html], { type: 'text/html' });
          const url = URL.createObjectURL(blob);
          navigateTab(newTab, url);
        } else {
          navigateTab(newTab, urlGame);
        }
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
        return '';
      }
    });
  };

  return {
    launchGame,
  };
}

export default useLaunchGame;
