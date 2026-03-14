import type { NotificationProvider } from '../domain/notification-provider';

export class SendOrderUpdateUseCase {
  constructor(private readonly provider: NotificationProvider) {}

  async execute(input: { recipient: string; confirmationCode: string }) {
    return this.provider.send({
      channel: 'email',
      recipient: input.recipient,
      template: 'order-update',
      variables: { confirmationCode: input.confirmationCode }
    });
  }
}
