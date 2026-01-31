export enum NotificationType {
  OTP = 'OTP',
  ORDER_PLACED = 'ORDER_PLACED',
  ORDER_SHIPPED = 'ORDER_SHIPPED',
  ORDER_DELIVERED = 'ORDER_DELIVERED',
}

export enum NotificationChannel {
  EMAIL = 'EMAIL',
  SMS = 'SMS',
  PUSH = 'PUSH',
}

export interface NotificationPayload {
  type: NotificationType;
  channel: NotificationChannel;
  to: string;
  data: Record<string, any>;
}



export interface NotificationMessage {
  body: string;
  subject?: string; // optional
}
