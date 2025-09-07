import type { Transaction } from '../entities/transaction.entity';
import { EntityManager } from 'typeorm';

export interface TransactionRepository {
  findById(id: string): Promise<Transaction | null>;
  findByAccountId(accountId: string): Promise<Transaction[]>;
  findByUserId(userId: string): Promise<Transaction[]>;
  save(transaction: Transaction): Promise<Transaction>;
  saveWithManager(
    transaction: Transaction,
    manager: EntityManager,
  ): Promise<Transaction>;
  findByAccountIdPaginated(
    accountId: string,
    offset: number,
    limit: number,
  ): Promise<Transaction[]>;
  findByUserIdPaginated(
    userId: string,
    offset: number,
    limit: number,
  ): Promise<Transaction[]>;
  findAllPaginated(offset: number, limit: number): Promise<Transaction[]>;
}
