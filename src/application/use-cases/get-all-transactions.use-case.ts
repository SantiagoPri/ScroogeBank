import { Injectable, Inject } from '@nestjs/common';
import type { TransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import { REPOSITORY_TOKENS } from '../tokens/repository.tokens';

export interface AllTransactionsResponse {
  transactions: Array<{
    id: string;
    accountId: string;
    userId: string;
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
export class GetAllTransactionsUseCase {
  constructor(
    @Inject(REPOSITORY_TOKENS.TRANSACTION_REPOSITORY)
    private readonly transactionRepository: TransactionRepository,
  ) {}

  async execute(
    page: number = 1,
    limit: number = 10,
  ): Promise<AllTransactionsResponse> {
    const offset = (page - 1) * limit;

    const transactions = await this.transactionRepository.findAllPaginated(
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
        userId: transaction.userId,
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
