import { BaseDomainException } from './base-domain.exception';

export class InvalidLoanAmountException extends BaseDomainException {
  readonly code = 'INVALID_LOAN_AMOUNT';
  
  constructor(amount: number, reason: string) {
    super(`Invalid loan amount ${amount}: ${reason}`);
  }
}