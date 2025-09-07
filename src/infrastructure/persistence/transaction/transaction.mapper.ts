import { Transaction } from '../../../domain/entities/transaction.entity';
import { TransactionTypeOrmEntity } from './transaction.typeorm.entity';

export class TransactionMapper {
  static toDomain(entity: TransactionTypeOrmEntity): Transaction {
    return new Transaction(
      entity.id,
      entity.accountId,
      entity.userId,
      entity.type,
      Number(entity.amount),
      entity.description || `${entity.type} transaction`,
      entity.createdAt,
    );
  }

  static toTypeOrm(transaction: Transaction): TransactionTypeOrmEntity {
    const entity = new TransactionTypeOrmEntity();
    entity.id = transaction.id;
    entity.accountId = transaction.accountId;
    entity.userId = transaction.userId;
    entity.type = transaction.type;
    entity.amount = transaction.amount;
    entity.description = transaction.description;
    entity.createdAt = transaction.createdAt;
    return entity;
  }
}
