import axiosClient from '../axiosClient';
import { GetBanksResponseData, AddBankAccountRequest, AddBankAccountResponse, ChangePasswordRequest, ChangePasswordResponse, ChangeWithdrawPasswordRequest, ChangeWithdrawPasswordResponse, BettingHistoryRequest, BettingHistoryResponse, TransactionHistoryRequest, TransactionHistoryResponse, CheckPasswordRequest, CheckPasswordResponse } from './types';

export const userAPI = {
  getBanks: async (): Promise<GetBanksResponseData> => {
    const res = await axiosClient.get('/bank');
    return res.data;
  },
  addBankAccount: async (data: AddBankAccountRequest): Promise<AddBankAccountResponse> => {
    const res = await axiosClient.post('/user/bank', data);
    return res.data;
  },
   changePassword: async (payload: ChangePasswordRequest): Promise<ChangePasswordResponse> => {
    const res = await axiosClient.post('/auth/change-password', payload);
    return res.data;
  },
  changeWithdrawPassword: async (data: ChangeWithdrawPasswordRequest): Promise<ChangeWithdrawPasswordResponse> => {
    const res = await axiosClient.patch('/user/bank/withdraw-password', data);
    return res.data;
  },
  getBettingHistory: async (params: BettingHistoryRequest = { page: 1, size: 10 }): Promise<BettingHistoryResponse> => {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.size) searchParams.append('size', params.size.toString());
    if (params.startDate) searchParams.append('startDate', params.startDate);
    if (params.endDate) searchParams.append('endDate', params.endDate);
    
    const res = await axiosClient.get(`/game/bet-history?${searchParams.toString()}`);
    return res as unknown as BettingHistoryResponse;
  },
  getTransactionHistory: async (params: TransactionHistoryRequest = { page: 1, size: 10 }): Promise<TransactionHistoryResponse> => {
    const searchParams = new URLSearchParams();

    if (params.direction) searchParams.append('direction', params.direction.toString());
    if (params.status!==undefined) searchParams.append('status', params.status.toString());
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.size) searchParams.append('size', params.size.toString());
    
    const res = await axiosClient.get(`/payment/transaction?${searchParams.toString()}`);
    return res as unknown as TransactionHistoryResponse;
  },
  checkPassword: async (payload: CheckPasswordRequest): Promise<CheckPasswordResponse> => {
    const res = await axiosClient.post(`/user/bank/check-password`, payload);
    return res as unknown as CheckPasswordResponse;
  },
 
};