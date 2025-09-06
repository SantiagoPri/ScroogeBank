import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';

@Injectable()
export class ApiKeyGeneratorService {
  constructor(private readonly configService: ConfigService) {}

  generateApiKey(role: 'customer' | 'bank_operator'): string {
    const prefix = this.configService.get<string>('API_KEY_PREFIX', 'scr_');
    const roleCode = role === 'customer' ? 'cust_' : 'op_';
    const randomString = randomBytes(16).toString('hex');

    return `${prefix}${roleCode}${randomString}`;
  }
}
