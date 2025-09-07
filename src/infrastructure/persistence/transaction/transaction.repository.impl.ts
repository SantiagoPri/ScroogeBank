import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { TransactionRepository } from '../../../domain/repositories/transaction.repository.interface';
import { Transaction } from '../../../domain/entities/transaction.entity';
import { TransactionTypeOrmEntity } from './transaction.typeorm.entity';
import { TransactionMapper } from './transaction.mapper';

@Injectable()
export class TransactionRepositoryImpl implements TransactionRepository {
  constructor(
    @InjectRepository(TransactionTypeOrmEntity)
    private readonly transactionRepository: Repository<TransactionTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<Transaction | null> {
    const entity = await this.transactionRepository.findOne({ where: { id } });
    return entity ? TransactionMapper.toDomain(entity) : null;
  }

  async findByAccountId(accountId: string): Promise<Transaction[]> {
    const entities = await this.transactionRepository.find({
      where: { accountId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => TransactionMapper.toDomain(entity));
  }

  async findByUserId(userId: string): Promise<Transaction[]> {
    const entities = await this.transactionRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => TransactionMapper.toDomain(entity));
  }

  async save(transaction: Transaction): Promise<Transaction> {
    const entity = TransactionMapper.toTypeOrm(transaction);
    const savedEntity = await this.transactionRepository.save(entity);
    return TransactionMapper.toDomain(savedEntity);
  }

  async saveWithManager(
    transaction: Transaction,
    manager: EntityManager,
  ): Promise<Transaction> {
    const entity = TransactionMapper.toTypeOrm(transaction);
    const savedEntity = await manager.save(TransactionTypeOrmEntity, entity);
    return TransactionMapper.toDomain(savedEntity);
  }

  async findByAccountIdPaginated(
    accountId: string,
    offset: number,
    limit: number,
  ): Promise<Transaction[]> {
    const entities = await this.transactionRepository.find({
      where: { accountId },
      order: { createdAt: 'DESC' },
      skip: offset,
      take: limit,
    });
    return entities.map((entity) => TransactionMapper.toDomain(entity));
  }

  async findByUserIdPaginated(
    userId: string,
    offset: number,
    limit: number,
  ): Promise<Transaction[]> {
    const entities = await this.transactionRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      skip: offset,
      take: limit,
    });
    return entities.map((entity) => TransactionMapper.toDomain(entity));
  }

  async findAllPaginated(
    offset: number,
    limit: number,
  ): Promise<Transaction[]> {
    const entities = await this.transactionRepository.find({
      order: { createdAt: 'DESC' },
      skip: offset,
      take: limit,
    });
    return entities.map((entity) => TransactionMapper.toDomain(entity));
  }
}
