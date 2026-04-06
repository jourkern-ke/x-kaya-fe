
export enum STORAGE_KEY {
  auth = '@app/auth',
  valid_time = '@app/valid_time',
}

export enum COOKIE_KEY {
  token = '@app/token',
}

export const STORAGE_NAME = {
  token: 'token-storage',
  loginModal: 'login-modal-storage',
  user: 'user-storage',
  timeCountDownDeposit: 'time-count-down-deposit',
};

export const appKeys = {
  all: ['app'],
  user: ['app', 'user'],
  settings: ['app', 'settings'],
  timeCountDownDeposit: ['app', 'timeCountDownDeposit'],
} as const;
