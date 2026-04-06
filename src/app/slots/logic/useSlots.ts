'use client';

import { useCallback, useMemo, useState } from 'react';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import useLaunchGame from '@/app/hooks/useLaunchGame';
import { gameAPI } from '@/app/services/game';
import { Game } from '@/app/services/game/type';
import { GAME_CATEGORY } from '@/app/utils/constants';
import { useSlotsProviderStore } from '@/app/zustand/slotsProviderStore';
import { useLanguageStore } from '@/app/zustand/languageStore';

function useSlots() {
  const { provider, setProvider, setIsFromMenuParent } =
    useSlotsProviderStore();

  const { launchGame } = useLaunchGame();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const currentLang = useLanguageStore((state) => state.currentLang);

  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: [
      'slotsGames',
      provider?.providerId,
      provider?.platform,
      search,
      currentLang,
    ],
    queryFn: ({ pageParam = 1 }) =>
      gameAPI.getGames({
        categoryId: GAME_CATEGORY.slots,
        providerId: provider?.providerId,
        page: pageParam,
        size: 30,
        search: search || undefined,
        platform: provider?.platform,
        lang: currentLang || 'id',
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    enabled: !!provider?.providerId,
    staleTime: 2 * 60 * 1000,
  });

  // Flatten all pages into a single games array
  const games = useMemo<Game[]>(
    () => data?.pages.flatMap((page) => page.data ?? []) ?? [],
    [data],
  );

  // Get pagination info from the last page
  const pagination = useMemo(
    () =>
      data?.pages[data.pages.length - 1]?.pagination ?? {
        total: 0,
        page: 1,
        size: 30,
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

      // Cancel in-flight queries for old provider
      queryClient.cancelQueries({
        queryKey: ['slotsGames', provider?.providerId],
      });
      // Drop cached pages for the target provider so switching tab
      // always starts from the first page items.
      queryClient.removeQueries({
        queryKey: ['slotsGames', tab?.providerId, tab?.platform],
      });

      setSearch(searchStr);
      setProvider(tab);
    },
    provider,
  };
}

export default useSlots;
