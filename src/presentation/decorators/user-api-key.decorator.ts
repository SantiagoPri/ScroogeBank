import { UseGuards, applyDecorators } from '@nestjs/common';
import { ApiSecurity } from '@nestjs/swagger';
import { UserApiKeyGuard } from '../guards/user-api-key.guard';

export function UserApiKeyAuth() {
  return applyDecorators(UseGuards(UserApiKeyGuard), ApiSecurity('api-key'));
}
