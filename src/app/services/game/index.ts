import axios from 'axios';
import axiosClient from '../axiosClient';
import {
  GetGamesRequest,
  GetGamesResponse,
  LaunchGameRequest,
  LaunchGameResponse,
  LaunchMenuGameRequest,
  LaunchMenuGameResponse,
} from './type';
import Cookies from 'js-cookie';
import { COOKIE_KEY } from '../../utils/keys';
import { useUserStore } from '../../zustand/userStore';
import { ENV } from '@/app/utils/constants';
import { emitAuthLogout } from '../../utils/authEvents';

const gameLaunchAxios = axios.create({
  baseURL: ENV.API_GAME,
});

const getLaunchGameLang = (lang?: string) => {
  const normalized = (lang || Cookies.get('lang') || '').trim();
  if (!normalized) return 'ind';
  if (normalized === 'id') return 'ind';
  return normalized;
};

gameLaunchAxios.interceptors.request.use(
  (config) => {
    if (config.headers) {
      const token = Cookies.get(COOKIE_KEY.token);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      // Align launch-game language with current selected language.
      config.headers['Accept-Language'] = getLaunchGameLang();
    }
    return config;
  },
  (error) => Promise.reject(error)
);

gameLaunchAxios.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      const token = Cookies.get(COOKIE_KEY.token);
      if (token) {
        Cookies.remove(COOKIE_KEY.token);
        const { clearUser } = useUserStore.getState();
        clearUser();
        emitAuthLogout('401');
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export const gameAPI = {
  getGames: async (params: GetGamesRequest = {}): Promise<GetGamesResponse> => {
    const searchParams = new URLSearchParams();

    if (params.categoryId) searchParams.append('categoryId', params.categoryId);
    if (params.providerId) searchParams.append('providerId', params.providerId);
    if (params.search) searchParams.append('search', params.search);
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.size) searchParams.append('size', params.size.toString());
    if (params.platform) searchParams.append('platform', params.platform);
    if (params.lang) searchParams.append('lang', params.lang);

    const res = await axiosClient.get(`/game?${searchParams.toString()}`);
    return res as unknown as GetGamesResponse;
  },

  getGamePlatform: async (
    params: GetGamesRequest = {}
  ): Promise<GetGamesResponse> => {
    const searchParams = new URLSearchParams();
    if (params.platform) searchParams.append('platform', params.platform);

    const res = await axiosClient.get(`/game?${searchParams.toString()}`);
    return res as unknown as GetGamesResponse;
  },

  launchGame: async (
    params: LaunchGameRequest
  ): Promise<LaunchGameResponse> => {
    const searchParams = new URLSearchParams();
    const lang = getLaunchGameLang(params.lang);

    if (params.isMobile !== undefined)
      searchParams.append('isMobile', params.isMobile.toString());
    if (params.gameTableId)
      searchParams.append('gameTableId', params.gameTableId);
    if (lang) searchParams.append('lang', lang);

    const res = await gameLaunchAxios.get(
      `/game/launch/game/${params.gameId}?${searchParams.toString()}`
    );
    return res as unknown as LaunchGameResponse;
  },

  launchMenuGame: async (
    params: LaunchMenuGameRequest
  ): Promise<LaunchMenuGameResponse> => {
    const searchParams = new URLSearchParams();
    const lang = getLaunchGameLang(params.lang);
    if (lang) searchParams.append('lang', lang);

    const res = await gameLaunchAxios.get(
      `/game/launch/game/${params.providerId}?${searchParams.toString()}`
    );
    return res as unknown as LaunchMenuGameResponse;
  },
};

export type {
  GetGamesRequest,
  GetGamesResponse,
  LaunchGameRequest,
  LaunchGameResponse,
  LaunchMenuGameRequest,
  LaunchMenuGameResponse,
};
