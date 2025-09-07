import { UseGuards, applyDecorators } from '@nestjs/common';
import { ApiSecurity } from '@nestjs/swagger';
import { AccountManagementGuard } from '../guards/account-management.guard';

export function AccountManagementAuth() {
  return applyDecorators(
    UseGuards(AccountManagementGuard),
    ApiSecurity('api-key'),
  );
}
