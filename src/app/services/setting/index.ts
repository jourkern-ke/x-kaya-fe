import axiosClient from '../axiosClient';
import type { SiteSetting } from './type';

export const settingAPI = {
  getSiteSetting: async (): Promise<SiteSetting> => {
    const res = await axiosClient.get('/config/site-setting');
    return res as any;
  },
};