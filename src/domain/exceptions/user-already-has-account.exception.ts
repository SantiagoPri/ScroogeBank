import { BaseDomainException } from './base-domain.exception';

export class UserAlreadyHasAccountException extends BaseDomainException {
  readonly code = 'USER_ALREADY_HAS_ACCOUNT';

  constructor(userId: string) {
    super(`User with ID ${userId} already has an account`);
    this.name = 'UserAlreadyHasAccountException';
  }
}
