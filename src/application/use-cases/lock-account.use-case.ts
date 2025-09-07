import { Injectable, Inject } from '@nestjs/common';
import type { AccountRepository } from '../../domain/repositories/account.repository.interface';
import { AccountNotFoundException } from '../../domain/exceptions/account-not-found.exception';
import { AccountAccessDeniedException } from '../../domain/exceptions/account-access-denied.exception';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';
import { Account } from '../../domain/entities/account.entity';

export interface LockAccountRequest {
  userId: string;
  userRole: string;
  accountId: string;
}

@Injectable()
export class LockAccountUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.ACCOUNT_REPOSITORY)
    private readonly accountRepository: AccountRepository,
  ) {}

  async execute(request: LockAccountRequest): Promise<Account> {
    const account = await this.accountRepository.findById(request.accountId);
    if (!account) {
      throw new AccountNotFoundException(request.accountId);
    }

    const isAccountOwner = account.userId === request.userId;
    const isBankOperator = request.userRole === 'bank_operator';

    if (!isAccountOwner && !isBankOperator) {
      throw new AccountAccessDeniedException(request.accountId, request.userId);
    }

    account.lock();

    await this.accountRepository.updateLockStatus(request.accountId, true);

    return account;
  }
}
