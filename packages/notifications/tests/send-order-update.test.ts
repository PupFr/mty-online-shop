import { describe, expect, it } from 'vitest';
import { SendOrderUpdateUseCase } from '../src/application/send-order-update.use-case';
import type { NotificationProvider } from '../src/domain/notification-provider';

const provider: NotificationProvider = {
  send: async () => ({ success: true, providerId: 'msg-1' })
};

describe('SendOrderUpdateUseCase', () => {
  it('dispatches notification through provider port', async () => {
    const useCase = new SendOrderUpdateUseCase(provider);
    const result = await useCase.execute({ recipient: 'ops@example.com', confirmationCode: 'ABC123' });
    expect(result.success).toBe(true);
  });
});
