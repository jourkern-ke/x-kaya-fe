import axiosClient from '../axiosClient';
import {
  LoginPayload,
  RegisterPayload,
  AuthResponseData,
  User,
  UserBalance,
} from './types';

export const authAPI = {
  login: async (payload: LoginPayload): Promise<AuthResponseData> => {
    const res = await axiosClient.post('/auth/login', payload);
    return res.data;
  },
  register: async (payload: RegisterPayload): Promise<AuthResponseData> => {
    const res = await axiosClient.post('/auth/register', payload);
    return res.data;
  },
  getUserInfo: async (): Promise<User> => {
    const res = await axiosClient.get('/auth/me');
    return res.data.data ?? res.data;
  },
  getBalance: async (): Promise<UserBalance> => {
    const res = await axiosClient.get('/user/balance');
    return res.data.data ?? res.data;
  },
};
