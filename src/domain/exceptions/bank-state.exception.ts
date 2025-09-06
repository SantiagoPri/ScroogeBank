import { BaseDomainException } from './base-domain.exception';

export class BankStateException extends BaseDomainException {
  readonly code = 'BANK_STATE_ERROR';
  
  constructor(message: string) {
    super(`Bank state error: ${message}`);
  }
}