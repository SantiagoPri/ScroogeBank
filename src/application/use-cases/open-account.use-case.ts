import { Injectable, Inject } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { AccountRepository } from '../../domain/repositories/account.repository.interface';
import { Account } from '../../domain/entities/account.entity';
import { UserAlreadyHasAccountException } from '../../domain/exceptions/user-already-has-account.exception';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

export interface OpenAccountRequest {
  userId: string;
}

export interface OpenAccountResponse {
  id: string;
  userId: string;
  balance: number;
  isLocked: boolean;
  createdAt: Date;
}

@Injectable()
export class OpenAccountUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.ACCOUNT_REPOSITORY)
    private readonly accountRepository: AccountRepository,
  ) {}

  async execute(request: OpenAccountRequest): Promise<OpenAccountResponse> {
    // Business rule: User can only have one account
    const existingAccount = await this.accountRepository.existsByUserId(
      request.userId,
    );
    if (existingAccount) {
      throw new UserAlreadyHasAccountException(request.userId);
    }

    // Create new account with 0 balance
    const account = new Account(randomUUID(), request.userId, 0, new Date());

    const createdAccount = await this.accountRepository.save(account);

    return {
      id: createdAccount.id,
      userId: createdAccount.userId,
      balance: createdAccount.balance,
      isLocked: createdAccount.isLocked,
      createdAt: createdAccount.createdAt,
    };
  }
}
