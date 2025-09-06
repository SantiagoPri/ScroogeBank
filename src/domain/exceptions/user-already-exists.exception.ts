import { BaseDomainException } from './base-domain.exception';

export class UserAlreadyExistsException extends BaseDomainException {
  readonly code = 'USER_ALREADY_EXISTS';

  constructor(email: string) {
    super(`User with email ${email} already exists`);
  }
}
