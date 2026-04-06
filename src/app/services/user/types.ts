export type Bank = {
  id: string;
  code: string;
  name: string;
  status: number;
  description: string;
  imageUrl: string;
};

export type GetBanksResponseData = {
  banks: Bank[];
};

export type AddBankAccountRequest = {
  bankId: string;
  accountNumber: string;
  AccountHolderName: string;
};

export type BankAccount = {
  user_id: string;
  bank_id: string;
  account_number: string;
  account_holder_name: string;
  created_at: string;
  updated_at: string;
};

export type AddBankAccountResponse = {
  userBank: BankAccount;
};

export type ChangePasswordRequest = {
  oldPassword: string;
  NewPassword: string;
  RetypePassword: string;
};

export type ChangePasswordResponse = {
  token?: string;
};

export type ChangeWithdrawPasswordRequest = {
  OldWithdrawPassword: string;
  WithdrawPassword: string;
  ReTypeWithdrawPassword: string;
};

export type ChangeWithdrawPasswordResponse = {
  message: string;
};

export type BettingHistoryItem = {
  time: string;
  betId: number;
  gameName: string;
  betAmount: number;
  validBetAmount: number;
  status: number; //0: pending, 1: won, 2: lost, 3: draw
  reward: number;
  betStatus: string; //win, lose, tie
};

export type BettingHistoryPagination = {
  total: number;
  page: number;
  size: number;
  totalPages: number;
};

export type BettingHistoryRequest = {
  page?: number;
  size?: number;
  startDate?: string;
  endDate?: string;
};

export type BettingHistoryResponse = {
  code: number;
  success: boolean;
  message: string;
  data: BettingHistoryItem[];
  pagination: BettingHistoryPagination;
};

export type TransactionHistoryItem = {
  id: string | null;
  userId: string | null;
  paymentMethodCode: string; //bank_transfer, qr, e-wallet, wallet
  direction: number; // 1: deposit, 2: withdrawal, 3: promo
  amount: number;
  promoAmount: number;
  originalAmount: number;
  fee: number;
  currencyCode: string;
  balanceBefore: number;
  balanceAfter: number;
  bankId: string | null;
  bankAccount: string;
  bankAccountHolder: string;
  status: number; // 0: pending, 1: success, 2: failed
  metadata: any;
  remarks: string;
  sign: string;
  signCallback: string;
  requestId: string;
  tid: string;
  tidCallback: string;
  url: string;
  merchant: string;
  promotionId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TransactionHistoryPagination = {
  total: number;
  page: number;
  size: number;
  totalPages: number;
};

export type TransactionHistoryRequest = {
  direction?: number;
  status?: number;
  page: number;
  size: number;
};

export type TransactionHistoryResponse = {
  code: number;
  success: boolean;
  message: string;
  data: TransactionHistoryItem[];
  pagination: TransactionHistoryPagination;
};

export type CheckPasswordRequest = {
  password: string;
};

export type CheckPasswordResponse = {
  code: number;
  success: boolean;
  message: string;
  data: string;
};
