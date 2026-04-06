import { create } from 'zustand';

export type TabType = "account" | "transaction" | "withdraw" | "betting" | "deposit";

interface UserInfoState {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const useUserInfoStore = create<UserInfoState>((set) => ({
  activeTab: "account",
  setActiveTab: (tab: TabType) => set({ activeTab: tab }),
})); 