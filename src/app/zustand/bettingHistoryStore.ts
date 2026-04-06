'use client';

import { create } from 'zustand';
import { BettingHistoryItem, BettingHistoryPagination } from '../services/user/types';
import { DateRange } from 'react-day-picker';
import { addDays } from 'date-fns';

interface BettingHistoryState {
  data: BettingHistoryItem[];
  pagination: BettingHistoryPagination | null;
  loading: boolean;
  error: string | null;
  currentPage:number;
  date?:DateRange;
  setData: (data: BettingHistoryItem[]) => void;
  setPagination: (pagination: BettingHistoryPagination | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setDate: (date: DateRange | undefined) => void;
  clearError: () => void;
  clearData: () => void;
  setCurrentPage: (page: number) => void;
}

export const useBettingHistoryStore = create<BettingHistoryState>((set) => ({
  data: [],
  pagination: null,
  loading: false,
  error: null,
  currentPage:1,
  date:{
    from: new Date(),
    to: new Date(),
  },
  setData: (data) => set({ data }),
  setPagination: (pagination) => set({ pagination }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setDate: (date) => set({ date }),
  clearError: () => set({ error: null }),
  clearData: () => set({ data: [], pagination: null }),
  setCurrentPage: (page) => set({ currentPage: page }),
}));