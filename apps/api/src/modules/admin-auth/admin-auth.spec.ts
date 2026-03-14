import { describe, expect, it } from 'vitest';
import { AdminAuthService } from './admin-auth.service';

describe('AdminAuthService', () => {
  it('returns auth placeholder', () => {
    const service = new AdminAuthService();
    expect(service.login({ email: 'ops@example.com', password: 'Password123' }).accepted).toBe(true);
  });
});
