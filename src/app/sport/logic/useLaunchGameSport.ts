'use client';

import { useGetGamesSport } from '@/app/hooks/useGetGamesSport';
import useLaunchGame from '@/app/hooks/useLaunchGame';
import { GetGamesRequest } from '@/app/services/game/type';
import { GAME_CATEGORY } from '@/app/utils/constants';
import { useState, useEffect } from 'react';

function useLaunchGameSport() {
  const [params, setParams] = useState<GetGamesRequest>({
    categoryId: GAME_CATEGORY.sport,
    page: 1,
    size: 1,
  });
  const [loading, setLoading] = useState(false);
  const [pendingProviderId, setPendingProviderId] = useState<string | null>(
    null
  );
  const { launchGame } = useLaunchGame();
  const { data, isLoading } = useGetGamesSport(params);

  const launchGameSport = async (providerId: string) => {
    if (loading) return;
    try {
      setLoading(true);
      setParams({
        categoryId: GAME_CATEGORY.sport,
        page: 1,
        size: 1,
        providerId,
      });
      setPendingProviderId(providerId);
    } catch (error) {
      console.log('Something went wrong');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (pendingProviderId && data && data?.data?.length > 0 && !isLoading) {
      launchGame(data.data[0].id);
      setPendingProviderId(null);
      setLoading(false);
    } else if (pendingProviderId && !isLoading) {
      launchGame(pendingProviderId);
      console.log('No game found for provider');
      setPendingProviderId(null);
      setLoading(false);
    }
  }, [data, isLoading, pendingProviderId, launchGame]);

  return {
    launchGameSport,
    loading,
    launchGame,
  };
}

export default useLaunchGameSport;
