import { Injectable, Inject } from '@nestjs/common';
import type { AccountRepository } from '../../domain/repositories/account.repository.interface';
import type { UserRepository } from '../../domain/repositories/user.repository.interface';
import { AccountNotFoundException } from '../../domain/exceptions/account-not-found.exception';
import { AccountAccessDeniedException } from '../../domain/exceptions/account-access-denied.exception';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';
import { Account } from '../../domain/entities/account.entity';

export interface UnlockAccountRequest {
  userId: string;
  userRole: string;
  accountId: string;
}

@Injectable()
export class UnlockAccountUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.ACCOUNT_REPOSITORY)
    private readonly accountRepository: AccountRepository,
  ) {}

  async execute(request: UnlockAccountRequest): Promise<Account> {
    // Find the account
    const account = await this.accountRepository.findById(request.accountId);
    if (!account) {
      throw new AccountNotFoundException(request.accountId);
    }

    // Validate access: user owns account OR user is bank operator
    const isAccountOwner = account.userId === request.userId;
    const isBankOperator = request.userRole === 'bank_operator';

    if (!isAccountOwner && !isBankOperator) {
      throw new AccountAccessDeniedException(request.accountId, request.userId);
    }

    // Unlock the account (idempotent operation)
    account.unlock();

    // Update database lock status
    await this.accountRepository.updateLockStatus(request.accountId, false);

    return account;
  }
}
