import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import Cookies from 'js-cookie';
import { ENV } from '../utils/constants';
import { COOKIE_KEY } from '../utils/keys';
import { isErrorResponse } from '../utils/typeguard';
import { toastCustom } from '../components/toast/custom';
import { useUserStore } from '../zustand/userStore';
import { emitAuthLogout } from '../utils/authEvents';

const axiosClient = axios.create({
  baseURL: ENV.API,
});

const onRequest = (
  config: InternalAxiosRequestConfig,
): InternalAxiosRequestConfig => {
  if (config.headers) {
    const token = Cookies.get(COOKIE_KEY.token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    const language = Cookies.get('lang') || 'en';
    // Add Accept-Language header
    config.headers['Accept-Language'] = language;
  }
  return config;
};
const onRequestError = async (error: AxiosError): Promise<AxiosError> =>
  Promise.reject(error);

const onResponse = (response: AxiosResponse): AxiosResponse => response.data;
const onResponseError = async (error: AxiosError): Promise<AxiosError> => {
  switch (error.response?.status) {
    case 403:
      break;
    case 401: {
      // TODO: uncomment khi xong UI
      // const token = Cookies.get(COOKIE_KEY.token);
      // if (token) {
      //   Cookies.remove(COOKIE_KEY.token);
      //   const { clearUser } = useUserStore.getState();
      //   clearUser();
      //   emitAuthLogout('401');
      // }
      break;
    }
    case 400:
    case 403: {
      const err = error.response?.data;
      if (isErrorResponse(err)) {
        toastCustom.error(err.error);
      }
      break;
    }
    case 500:
      console.log('500', error.response?.data);
      break;
    default:
  }
  let res: unknown;
  if (error.response && typeof error.response.data === 'object') {
    res = {
      ...error.response.data,
      status: error.response.status,
    };
  }
  return Promise.reject(res ?? error.response);
};

axiosClient.interceptors.request.use(onRequest, onRequestError);
axiosClient.interceptors.response.use(onResponse, onResponseError);

export default axiosClient;
