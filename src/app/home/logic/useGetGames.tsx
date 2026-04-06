'use client';

import useLaunchGame from '@/app/hooks/useLaunchGame';
import { gameAPI } from '@/app/services/game';
import { Game } from '@/app/services/game/type';
import { GAME_CATEGORY, GAME_PROVIDER_ID } from '@/app/utils/constants';
import { useInfiniteQuery } from '@tanstack/react-query';

function useGetGames(size = 30) {
  const { launchGame } = useLaunchGame();
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['get-games'],
      queryFn: async ({ pageParam = 1 }) => {
        const resp = await gameAPI.getGames({
          categoryId: GAME_CATEGORY.slots,
          providerId: `${GAME_PROVIDER_ID.pragmaticSlot},${GAME_PROVIDER_ID.pgsoft}`,
          page: pageParam,
          size,
        });
        return {
          list: resp.data ?? [],
          pagination: resp.pagination,
        };
      },
      getNextPageParam: (lastPage) => {
        if (!lastPage) return undefined;
        const nextPage =
          lastPage.pagination.page < lastPage.pagination.totalPages
            ? lastPage.pagination.page + 1
            : undefined;
        return nextPage;
      },
      initialPageParam: 1,
      staleTime: 2 * 60 * 1000,
    });

  const games: Game[] = data?.pages.flatMap((p) => p.list) ?? [];

  return {
    launchGame,
    games,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    loadMore: () => {
      if (hasNextPage) fetchNextPage();
    },
  };
}

export default useGetGames;
