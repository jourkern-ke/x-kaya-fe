export type LoginPayload = {
  username: string;
  password: string;
};

export type RegisterPayload = {
  username: string;
  password: string;
  retypePassword: string;
  email: string;
  phone: string;
};

export type AuthResponse = {
  code: number;
  success: boolean;
  message: string;
  data: {
    token: string;
  };
};

export type AuthResponseData = {
  token: string;
};

export type UserBank = {
  bankId: string;
  bankName: string;
  bankCode: string;
  accountNumber: string;
  accountHolderName: string;
  bankImageUrl: string;
  maxDepositAmount: number;
  maxWithdrawalAmount: number;
  minDepositAmount: number;
  minWithdrawalAmount: number;
};

export type UserBalance = {
  balance: number;
  bonusBalance?: number;
  currencyCode: string;
  turnover?: number;
  createdAt: string;
  updatedAt: string;
  currentPromotion?: CurrentPromotion;
};

export type CurrentPromotion = {
  promotionId?: string;
  claimedAt?: string;
  status?: number;
  metadata?: any;
  hasPendingTransaction?: boolean;
};

export type User = {
  userId?: string;
  username?: string;
  screenName?: string;
  password?: string;
  secondaryPassword?: string | null;
  email?: string;
  phone?: string;
  status?: number;
  role?: number;
  createdAt?: string;
  updatedAt?: string;
  userBank?: UserBank;
  userBalance?: UserBalance;
  avatar?: string;
  currentPromotion?: CurrentPromotion;
  [key: string]: any;
};
