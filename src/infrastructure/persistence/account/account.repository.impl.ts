import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { AccountRepository } from '../../../domain/repositories/account.repository.interface';
import { Account } from '../../../domain/entities/account.entity';
import { AccountTypeOrmEntity } from './account.typeorm.entity';
import { AccountMapper } from './account.mapper';

@Injectable()
export class AccountRepositoryImpl implements AccountRepository {
  constructor(
    @InjectRepository(AccountTypeOrmEntity)
    private readonly accountRepository: Repository<AccountTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<Account | null> {
    const entity = await this.accountRepository.findOne({ where: { id } });
    return entity ? AccountMapper.toDomain(entity) : null;
  }

  async findByUserId(userId: string): Promise<Account | null> {
    const entity = await this.accountRepository.findOne({ where: { userId } });
    return entity ? AccountMapper.toDomain(entity) : null;
  }

  async save(account: Account): Promise<Account> {
    const entity = AccountMapper.toTypeOrm(account);
    const savedEntity = await this.accountRepository.save(entity);
    return AccountMapper.toDomain(savedEntity);
  }

  async delete(id: string): Promise<void> {
    await this.accountRepository.delete(id);
  }

  async existsByUserId(userId: string): Promise<boolean> {
    const count = await this.accountRepository.count({ where: { userId } });
    return count > 0;
  }

  async incrementBalance(
    accountId: string,
    amount: number,
    manager: EntityManager,
  ): Promise<void> {
    await manager.query(
      'UPDATE accounts SET balance = balance + $1 WHERE id = $2',
      [amount, accountId],
    );
  }

  async findByIdWithLock(
    accountId: string,
    manager: EntityManager,
  ): Promise<Account | null> {
    const entity = await manager.findOne(AccountTypeOrmEntity, {
      where: { id: accountId },
      lock: { mode: 'pessimistic_write' },
    });
    return entity ? AccountMapper.toDomain(entity) : null;
  }

  async decrementBalance(
    accountId: string,
    amount: number,
    manager: EntityManager,
  ): Promise<void> {
    const result = await manager.query(
      'UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1',
      [amount, accountId],
    );
    if (result[1] === 0) {
      throw new Error('Insufficient funds or account not found');
    }
  }

  async updateLockStatus(accountId: string, isLocked: boolean): Promise<void> {
    await this.accountRepository.query(
      'UPDATE accounts SET is_locked = $1 WHERE id = $2',
      [isLocked, accountId],
    );
  }
}
s;
