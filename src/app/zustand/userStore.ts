import { create, StateCreator } from 'zustand';
import { persist, createJSONStorage, PersistOptions } from 'zustand/middleware';
import { STORAGE_NAME } from '../utils/keys';
import { User } from '../services/auth/types';

interface UserState {
  userInfo: User | undefined;
  setUserInfo: (user: User | undefined) => void;
  clearUser: () => void;
}

type MyPersist = (
  config: StateCreator<UserState>,
  options: PersistOptions<UserState>
) => StateCreator<UserState>;

export const useUserStore = create<UserState>(
  (persist as MyPersist)(
    (set) => ({
      userInfo: undefined,
      setUserInfo: (user: User | undefined) => set({ userInfo: user }),
      clearUser: () => {
        localStorage.removeItem(STORAGE_NAME.user);
        set({ userInfo: undefined });
      },
    }),
    {
      name: STORAGE_NAME.user,
      storage: createJSONStorage(() => localStorage),
    }
  )
);
