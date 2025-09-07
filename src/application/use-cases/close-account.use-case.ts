import { Injectable, Inject } from '@nestjs/common';
import type { AccountRepository } from '../../domain/repositories/account.repository.interface';
import { AccountNotFoundException } from '../../domain/exceptions/account-not-found.exception';
import { AccountAccessDeniedException } from '../../domain/exceptions/account-access-denied.exception';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

export interface CloseAccountRequest {
  accountId: string;
  userId: string;
}

export interface CloseAccountResponse {
  success: boolean;
  message: string;
}

@Injectable()
export class CloseAccountUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.ACCOUNT_REPOSITORY)
    private readonly accountRepository: AccountRepository,
  ) {}

  async execute(request: CloseAccountRequest): Promise<CloseAccountResponse> {
    // Find the account
    const account = await this.accountRepository.findById(request.accountId);
    if (!account) {
      throw new AccountNotFoundException(request.accountId);
    }

    // Validate account ownership
    if (account.userId !== request.userId) {
      throw new AccountAccessDeniedException(request.accountId, request.userId);
    }

    account.close();

    // Delete the account
    await this.accountRepository.delete(request.accountId);

    return {
      success: true,
      message: 'Account closed successfully',
    };
  }
}
