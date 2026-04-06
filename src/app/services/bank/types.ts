export enum PaymentType {
  BANK = 'bank',
  QRCODE = 'qrcode',
  WALLET = 'wallet',
  EWALLET = 'ewallet',
}

export type Promotion = {
  promotionId: string;
  promotionImageUrl: string;
  code: string;
  title: string;
  name: string;
  description: string;
  content: string;
  type: number;
  percentage: number;
  maxBonus: number;
  minDeposit?: number;
  turnoverRate: number;
  startTime: string;
  endTime: string;
  status: number;
  isHide?: boolean;
  metadata: {
    thumb: string;
    banner: string;
    footerMob: string;
    footerWeb: string;
  };
};

export type PromotionResponse = {
  code: number;
  success: boolean;
  message: string;
  data: Promotion[];
};

export type BankAccount = {
  accountId: string;
  accountName: string;
  accountNumber: string;
};

export type DepositBank = {
  bankId: string;
  bankCode: string;
  bankName: string;
  bankImageUrl: string;
  bankAccount: BankAccount[];
  maxDepositAmount: number;
  maxWithdrawalAmount: number;
  minDepositAmount: number;
  minWithdrawalAmount: number;
  bankStatus: number; // 1: active, 3: maintain
};

export type DepositMethod = {
  paymentMethodID: string;
  code: string;
  name: string;
  direction: string;
  bank: DepositBank[];
};

export type DepositMethodRequest = {
  paymentType?: PaymentType;
  direction?: number;
};

export type DepositMethodResponse = {
  code: number;
  success: boolean;
  message: string;
  data: DepositMethod[];
};

export type PaymentAccountsRequest = {
  paymentType?: string;
  direction?: number;
};

export type PaymentAccount = {
  accountId: string;
  accountName: string;
  accountNumber: string;
  accountStatus?: number;
  bankId: string;
  bankCode: string;
  bankName: string;
  bankImageUrl: string;
  bankStatus?: number;
};

export type PaymentAccountsResponse = {
  code: number;
  success: boolean;
  message: string;
  data: PaymentAccount[];
};

export type CreateDepositRequest = {
  paymentID: string;
  originalAmount: number;
  promotionID?: string;
  bankID?: string;
  accountID?: string;
  userId: string;
};

export type CreateDepositFormData = {
  paymentID: string;
  originalAmount: number;
  promotionID?: string;
  bankID?: string;
  accountID?: string;
  userId: string;
  proof?: File;
};

export type CreateDepositResponseData = {
  paymentID: string;
  bankCode: string;
  amount: number;
  promotionID: string;
  transactionID: string;
  url: string;
  userId: string | null;
  qr?: string;
  transactionCode?: string;
  bankImageUrl?: string;
  bankName?: string;
  accountName?: string;
  accountNumber?: string;
};

export type CreateDepositResponse = {
  code: number;
  success: boolean;
  message: string;
  data: CreateDepositResponseData;
};

export type CreateWithdrawRequest = {
  paymentID: string;
  originalAmount: number;
};

export type CreateWithdrawResponseData = {
  paymentID: string;
  bankCode: string;
  amount: number;
  transactionID: string;
  url?: string;
  userId: string | null;
};

export type CreateWithdrawResponse = {
  code: number;
  success: boolean;
  message: string;
  data: CreateWithdrawResponseData;
};

export type DepositPendingResponse = {
  code: number;
  success: boolean;
  message: string;
  data: DepositPending[];
};

export type DepositPending = {
  paymentID: string;
  bankCode: string;
  amount: number;
  promotionID: string;
  transactionID: string;
  url: string;
  userId: string | null;
  qr?: string;
  transactionCode?: string;
  expiredAt: string;
  bankAccount: string;
  bankAccountHolder?: string;
  bankImageUrl?: string;
  paymentMethodCode?: string; //bank qrcode ewallet
};
