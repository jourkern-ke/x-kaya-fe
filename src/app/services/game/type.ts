export type Game = {
  id: string;
  providerId: string;
  categoryId: string;
  name: string;
  code: string;
  gameType?: string;
  imageUrl: string;
  image?: string;
  rtp?: number | string;
  rtpValue?: number | string;
  rtpPercent?: number | string;
  metadata: Record<string, any>;
  status: number;
};

export type GamePagination = {
  total: number;
  page: number;
  size: number;
  totalPages: number;
};

export type GetGamesRequest = {
  categoryId?: string;
  providerId?: string;
  search?: string;
  page?: number;
  size?: number;
  platform?: string;
  lang?: string;
};

export type GetGamesResponse = {
  code: number;
  success: boolean;
  message: string;
  data: Game[];
  pagination: GamePagination;
};

export type LaunchGameResponse = {
  code: number;
  success: boolean;
  message: string;
  data: GameLaunch;
};

export type GameLaunch = {
  providerId: string;
  userId: string;
  username: string;
  url: string;
  createdAt: string;
  updatedAt: string;
};

export type LaunchGameRequest = {
  gameId: string;
  isMobile?: boolean;
  gameTableId?: string;
  lang?: string;
};

// New types for launchMMenuGame
export type LaunchMenuGameResponse = LaunchGameResponse;

export type LaunchMenuGameRequest = {
  providerId: string;
  lang?: string;
};
