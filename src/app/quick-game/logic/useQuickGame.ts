'use client';

import { useCallback, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useLaunchGame from '@/app/hooks/useLaunchGame';
import { gameAPI } from '@/app/services/game';
import { Game } from '@/app/services/game/type';
import { GAME_CATEGORY } from '@/app/utils/constants';

const PAGE_SIZE = 18;

function useQuickGame() {
  const { launchGame } = useLaunchGame();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['quickGames', search],
    queryFn: () =>
      gameAPI.getGames({
        categoryId: GAME_CATEGORY.quickGame,
        size: 200,
        search: search || undefined,
      }),
    staleTime: 2 * 60 * 1000,
  });

  const allGames = useMemo<Game[]>(() => data?.data ?? [], [data]);

  const games = useMemo<Game[]>(
    () => allGames.slice(0, page * PAGE_SIZE),
    [allGames, page],
  );

  const hasMore = games.length < allGames.length;

  const loadMore = useCallback(() => {
    setPage((prev) => prev + 1);
  }, []);

  const searchGames = useCallback((searchStr: string) => {
    setSearch(searchStr);
    setPage(1);
  }, []);

  return {
    launchGame,
    games,
    loading: isLoading,
    searchGames,
    loadMore,
    hasMore,
  };
}

export default useQuickGame;
