import { BaseDomainException } from './base-domain.exception';

export class InsufficientFundsException extends BaseDomainException {
  readonly code = 'INSUFFICIENT_FUNDS';
  
  constructor(accountId: string, requestedAmount: number, availableBalance: number) {
    super(`Account ${accountId} has insufficient funds. Requested: ${requestedAmount}, Available: ${availableBalance}`);
  }
}