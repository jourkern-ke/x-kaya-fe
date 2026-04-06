'use client';

import { useCallback, useMemo, useState } from 'react';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import useLaunchGame from '@/app/hooks/useLaunchGame';
import { gameAPI } from '@/app/services/game';
import { Game } from '@/app/services/game/type';
import { GAME_CATEGORY } from '@/app/utils/constants';
import { useJackpotProviderStore } from '@/app/zustand/jackpotProviderStore';

function useJackpot() {
  const { provider, setProvider } = useJackpotProviderStore();

  const { launchGame } = useLaunchGame();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');

  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ['jackpotGames', provider?.providerId, provider?.platform, search],
    queryFn: ({ pageParam = 1 }) =>
      gameAPI.getGames({
        categoryId: GAME_CATEGORY.slots,
        providerId: provider?.providerId,
        page: pageParam,
        size: 40,
        search: search || undefined,
        platform: provider?.platform,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    enabled: !!provider?.providerId,
    staleTime: 2 * 60 * 1000,
  });

  const games = useMemo<Game[]>(
    () => data?.pages.flatMap((page) => page.data ?? []) ?? [],
    [data],
  );

  const pagination = useMemo(
    () =>
      data?.pages[data.pages.length - 1]?.pagination ?? {
        total: 0,
        page: 1,
        size: 40,
        totalPages: 0,
      },
    [data],
  );

  const searchGames = useCallback((searchStr: string) => {
    setSearch(searchStr);
  }, []);

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return {
    launchGame,
    games,
    loading: isLoading || isFetchingNextPage,
    pagination,
    loadMore,
    searchGames,
    setProvider: (tab: any, searchStr: string = '') => {
      if (provider?.key === tab.key) return;

      queryClient.cancelQueries({
        queryKey: ['jackpotGames', provider?.providerId],
      });
      // Ensure provider switch starts from first page (fresh list)
      queryClient.removeQueries({
        queryKey: ['jackpotGames', tab?.providerId, tab?.platform],
      });

      setSearch(searchStr);
      setProvider(tab);
    },
    provider,
  };
}

export default useJackpot;
