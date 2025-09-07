import { BaseDomainException } from './base-domain.exception';

export class AccountLockedException extends BaseDomainException {
  readonly code = 'ACCOUNT_LOCKED';

  constructor(accountId: string) {
    super(
      `Account ${accountId} is locked. Withdrawals are blocked, but deposits are still allowed.`,
    );
  }
}
