import axiosClient from '../axiosClient';
import { Notifications } from './type';

const notificationApi = {
  getNotifications: async (): Promise<Notifications[]> => {
    const response = await axiosClient.get('/notification/banner');
    return response.data;
  },
};

export default notificationApi;