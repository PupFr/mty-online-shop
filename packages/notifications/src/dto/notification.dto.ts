export type NotificationPreferenceDto = {
  customerId: string;
  channel: 'email' | 'sms' | 'whatsapp';
  enabled: boolean;
};
