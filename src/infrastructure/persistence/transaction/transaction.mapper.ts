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
      entity.timestamp,
    );
  }

  static toTypeOrm(transaction: Transaction): TransactionTypeOrmEntity {
    const entity = new TransactionTypeOrmEntity();
    entity.id = transaction.id;
    entity.accountId = transaction.accountId;
    entity.userId = transaction.userId;
    entity.type = transaction.type;
    entity.amount = transaction.amount;
    entity.timestamp = transaction.timestamp;
    return entity;
  }
}
