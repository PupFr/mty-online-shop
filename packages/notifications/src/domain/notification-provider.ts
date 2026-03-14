export type NotificationMessage = {
  channel: 'email' | 'sms' | 'whatsapp';
  recipient: string;
  template: string;
  variables: Record<string, string>;
};

export interface NotificationProvider {
  send(message: NotificationMessage): Promise<{ success: boolean; providerId?: string }>;
}
