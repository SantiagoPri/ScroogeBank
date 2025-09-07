import { BaseDomainException } from './base-domain.exception';

export class AccountNotCloseableException extends BaseDomainException {
  readonly code = 'ACCOUNT_NOT_CLOSEABLE';

  constructor(balance: number) {
    super(
      `Account cannot be closed. Balance must be exactly 0, but current balance is ${balance}`,
    );
    this.name = 'AccountNotCloseableException';
  }
}
