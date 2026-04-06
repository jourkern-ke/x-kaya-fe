import axiosClient from '../axiosClient';
import {
  PromotionResponse,
  DepositMethodRequest,
  DepositMethodResponse,
  PaymentAccountsRequest,
  PaymentAccountsResponse,
  PaymentType,
  CreateDepositRequest,
  CreateDepositResponse,
  CreateWithdrawRequest,
  CreateWithdrawResponse,
  DepositPendingResponse,
} from './types';

export const bankAPI = {
  getPromotions: async (): Promise<PromotionResponse> => {
    const res = await axiosClient.get('/promotions');
    return res as unknown as PromotionResponse;
  },
  getPromotionsPending: async (): Promise<DepositPendingResponse> => {
    const res = await axiosClient.get('/payment/deposit/pending');
    return res as unknown as DepositPendingResponse;
  },
  getPromotionsWithPaymentMethod: async (id: string): Promise<any> => {
    const res = await axiosClient.get(`/promotions/new?paymentMethod=${id}`);
    return res as unknown as any;
  },

  getBankWithMethods: async (
    params: DepositMethodRequest = {
      paymentType: PaymentType.BANK,
      direction: 1,
    },
  ): Promise<DepositMethodResponse> => {
    const searchParams = new URLSearchParams();
    if (params.paymentType)
      searchParams.append('paymentType', params.paymentType);
    if (params.direction)
      searchParams.append('direction', params.direction.toString());

    const res = await axiosClient.get(
      `/payment/method?${searchParams.toString()}`,
    );
    return res as unknown as DepositMethodResponse;
  },

  getPaymentAccounts: async (
    params: PaymentAccountsRequest = {
      paymentType: 'bank,ewallet',
      direction: 1,
    },
  ): Promise<PaymentAccountsResponse> => {
    const searchParams = new URLSearchParams();
    if (params.paymentType) searchParams.append('paymentType', params.paymentType);
    if (params.direction)
      searchParams.append('direction', params.direction.toString());

    const res = await axiosClient.get(
      `/payment/accounts?${searchParams.toString()}`,
    );
    return res as unknown as PaymentAccountsResponse;
  },

  createDeposit: async (
    depositData: CreateDepositRequest | FormData,
  ): Promise<CreateDepositResponse> => {
    const res = await axiosClient.post('/payment/deposit', depositData);
    return res as unknown as CreateDepositResponse;
  },

  createWithdraw: async (
    withdrawData: CreateWithdrawRequest,
  ): Promise<CreateWithdrawResponse> => {
    const res = await axiosClient.post('/payment/withdrawal', withdrawData);
    return res as unknown as CreateWithdrawResponse;
  },
};
