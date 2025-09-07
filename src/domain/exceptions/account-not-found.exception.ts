import { BaseDomainException } from './base-domain.exception';

export class AccountNotFoundException extends BaseDomainException {
  readonly code = 'ACCOUNT_NOT_FOUND';

  constructor(accountId: string) {
    super(`Account with ID ${accountId} not found`);
    this.name = 'AccountNotFoundException';
  }
}
