import { Injectable, Inject } from '@nestjs/common';
import type { TransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

export interface UserTransactionsResponse {
  transactions: Array<{
    id: string;
    accountId: string;
    type: string;
    amount: number;
    description: string;
    createdAt: Date;
  }>;
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

@Injectable()
export class GetUserTransactionsUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.TRANSACTION_REPOSITORY)
    private readonly transactionRepository: TransactionRepository,
  ) {}

  async execute(
    userId: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<UserTransactionsResponse> {
    const offset = (page - 1) * limit;

    const transactions = await this.transactionRepository.findByUserIdPaginated(
      userId,
      offset,
      limit,
    );

    // For now, we'll estimate total based on returned results
    // In a real implementation, you'd want a count method
    const hasNext = transactions.length === limit;
    const hasPrev = page > 1;

    return {
      transactions: transactions.map((transaction) => ({
        id: transaction.id,
        accountId: transaction.accountId,
        type: transaction.type,
        amount: transaction.amount,
        description: transaction.description,
        createdAt: transaction.createdAt,
      })),
      pagination: {
        page,
        limit,
        total: transactions.length, // This should be a proper count query
        hasNext,
        hasPrev,
      },
    };
  }
}
