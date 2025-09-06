import { UseGuards, applyDecorators } from '@nestjs/common';
import { ApiSecurity } from '@nestjs/swagger';
import { ApiKeyAuthGuard } from '../guards/api-key-auth.guard';

export function ApiKeyAuth() {
  return applyDecorators(
    UseGuards(ApiKeyAuthGuard),
    ApiSecurity('api-key'),
  );
}