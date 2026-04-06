'use client';

import { create } from 'zustand';
import { TransactionHistoryItem, TransactionHistoryPagination, TransactionHistoryRequest } from '../services/user/types';

interface TransactionHistoryState {
  data: TransactionHistoryItem[];
  pagination: TransactionHistoryPagination | null;
  filter: TransactionHistoryRequest;
  loading: boolean;
  error: string | null;
  setData: (data: TransactionHistoryItem[]) => void;
  setPagination: (pagination: TransactionHistoryPagination | null) => void;
  setFilter: (filter: TransactionHistoryRequest) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  clearData: () => void;
}

export const useTransactionHistoryStore = create<TransactionHistoryState>((set) => ({
  data: [],
  pagination: null,
  filter: {page:1, size:10},
  loading: false,
  error: null,
  setData: (data) => set({ data }),
  setPagination: (pagination) => set({ pagination }),
  setFilter: (filter) => set({ filter }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
  clearData: () => set({ data: [], pagination: null, filter: {page:1, size:10} }),
}));