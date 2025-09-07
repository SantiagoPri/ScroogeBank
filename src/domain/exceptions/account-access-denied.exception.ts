import { BaseDomainException } from './base-domain.exception';

export class AccountAccessDeniedException extends BaseDomainException {
  readonly code = 'ACCOUNT_ACCESS_DENIED';

  constructor(accountId: string, userId: string) {
    super(`User ${userId} is not authorized to access account ${accountId}`);
  }
}
