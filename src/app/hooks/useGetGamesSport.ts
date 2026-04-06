'use client';

import { useQuery } from '@tanstack/react-query';
import { gameAPI } from '../services/game';
import { GetGamesRequest, GetGamesResponse } from '../services/game/type';
import { GAME_CATEGORY } from '../utils/constants';

export function useGetGamesSport(params?: GetGamesRequest) {
  const query = useQuery<GetGamesResponse, Error>({
    queryKey: ['gamesSport', params],
    queryFn: async () => {
      const result = await gameAPI.getGames({
        categoryId: GAME_CATEGORY.sport,
        page: params?.page || 1,
        size: params?.size || 10,
        providerId: params?.providerId,
        search: params?.search,
      });
      return result;
    },
    staleTime: 5 * 60 * 1000,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
