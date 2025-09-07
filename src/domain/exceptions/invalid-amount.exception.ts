import { BaseDomainException } from './base-domain.exception';

export class InvalidAmountException extends BaseDomainException {
  readonly code = 'INVALID_AMOUNT';

  constructor(amount: number) {
    super(`Transaction amount must be positive, but got ${amount}`);
  }
}
