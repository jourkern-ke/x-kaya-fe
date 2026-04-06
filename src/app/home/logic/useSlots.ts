'use client';

import useLaunchGame from '@/app/hooks/useLaunchGame';
import { gameAPI } from '@/app/services/game';
import { Game } from '@/app/services/game/type';
import { GAME_CATEGORY, GAME_PROVIDER_ID } from '@/app/utils/constants';
import { useEffect, useState } from 'react';

function useSlots() {
  const [topSlots, setTopSlots] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const { launchGame } = useLaunchGame();

  const getGames = async (size: number) => {
    try {
      setLoading(true);
      const resp = await gameAPI.getGames({
        categoryId: GAME_CATEGORY.slots,
        providerId: `${GAME_PROVIDER_ID.pragmaticSlot},${GAME_PROVIDER_ID.pgsoft}`,
        page: 1,
        size: size,
      });
      setTopSlots(resp.data ?? []);
    } catch (error) {
      console.log('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    !loading && topSlots.length === 0 && getGames(24);
  }, []);

  return {
    launchGame,
    getGames,
    topSlots,
    loading,
  };
}

export default useSlots;
