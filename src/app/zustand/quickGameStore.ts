import { create } from 'zustand';
import { Game } from '../services/game/type';


interface QuickGameProviderState {
  games: Game[];
  setGames: (games: Game[]) => void;
}

export const useQuickGameProviderStore = create<QuickGameProviderState>((set) => ({
  games:[],
  setGames: (games: Game[]) => set({ games }),
}));