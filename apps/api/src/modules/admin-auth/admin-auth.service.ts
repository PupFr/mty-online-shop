import { Injectable } from '@nestjs/common';
import type { AdminLoginDto } from './admin-auth.dto';

@Injectable()
export class AdminAuthService {
  login(dto: AdminLoginDto) {
    return {
      module: 'admin-auth',
      accepted: true,
      email: dto.email,
      todo: 'Implement secure session auth, role checks, CSRF, and audit logging.'
    };
  }
}
