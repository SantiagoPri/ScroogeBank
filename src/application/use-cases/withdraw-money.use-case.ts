import { Injectable, Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import type { AccountRepository } from '../../domain/repositories/account.repository.interface';
import type { TransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import type { BankStateRepository } from '../../domain/repositories/bank-state.repository.interface';
import { Transaction } from '../../domain/entities/transaction.entity';
import { Account } from '../../domain/entities/account.entity';
import { AccountNotFoundException } from '../../domain/exceptions/account-not-found.exception';
import { AccountAccessDeniedException } from '../../domain/exceptions/account-access-denied.exception';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

@Injectable()
export class WithdrawMoneyUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.ACCOUNT_REPOSITORY)
    private readonly accountRepository: AccountRepository,
    @Inject(REPOSITORY_TOKENS.TRANSACTION_REPOSITORY)
    private readonly transactionRepository: TransactionRepository,
    @Inject(REPOSITORY_TOKENS.BANK_STATE_REPOSITORY)
    private readonly bankStateRepository: BankStateRepository,
    private readonly dataSource: DataSource,
  ) {}

  async execute(
    userId: string,
    accountId: string,
    amount: number,
  ): Promise<Account> {
    return await this.dataSource.transaction(async (manager) => {
      const account = await this.accountRepository.findByIdWithLock(
        accountId,
        manager,
      );
      if (!account) {
        throw new AccountNotFoundException(accountId);
      }

      if (account.userId !== userId) {
        throw new AccountAccessDeniedException(accountId, userId);
      }

      account.withdraw(amount);

      await this.accountRepository.decrementBalance(accountId, amount, manager);

      await this.bankStateRepository.decrementMoney(amount, manager);

      const transaction = new Transaction(
        uuidv4(),
        accountId,
        userId,
        'withdrawal',
        amount,
        `Withdrawal of $${amount}`,
      );

      await this.transactionRepository.saveWithManager(transaction, manager);

      return account;
    });
  }
}
