export interface Notifications {
  name: string;
  startDate: string;
  endDate: string;
  description: string;
  status: number;
}

export interface GetNotificationsResponse {
  code: number;
  success: boolean;
  message: string;
  data: Notifications[];
  timestamp: string;
}