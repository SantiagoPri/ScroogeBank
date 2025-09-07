import { Account } from '../entities/account.entity';
import { EntityManager } from 'typeorm';

export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  findByUserId(userId: string): Promise<Account | null>;
  save(account: Account): Promise<Account>;
  delete(id: string): Promise<void>;
  existsByUserId(userId: string): Promise<boolean>;
  incrementBalance(
    accountId: string,
    amount: number,
    manager: EntityManager,
  ): Promise<void>;
  findByIdWithLock(
    accountId: string,
    manager: EntityManager,
  ): Promise<Account | null>;
  decrementBalance(
    accountId: string,
    amount: number,
    manager: EntityManager,
  ): Promise<void>;
  updateLockStatus(accountId: string, isLocked: boolean): Promise<void>;
}
