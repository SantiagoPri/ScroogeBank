import { BaseDomainException } from './base-domain.exception';

export class InvalidTransactionTypeException extends BaseDomainException {
  readonly code = 'INVALID_TRANSACTION_TYPE';

  constructor(type: string) {
    super(
      `Transaction type must be either 'deposit' or 'withdrawal', but got '${type}'`,
    );
  }
}
