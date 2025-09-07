import { Account } from '../../../domain/entities/account.entity';
import { AccountTypeOrmEntity } from './account.typeorm.entity';

export class AccountMapper {
  static toDomain(entity: AccountTypeOrmEntity): Account {
    return new Account(
      entity.id,
      entity.userId,
      Number(entity.balance),
      entity.createdAt,
      entity.isLocked,
    );
  }

  static toTypeOrm(account: Account): AccountTypeOrmEntity {
    const entity = new AccountTypeOrmEntity();
    entity.id = account.id;
    entity.userId = account.userId;
    entity.balance = account.balance;
    entity.isLocked = account.isLocked;
    entity.createdAt = account.createdAt;
    return entity;
  }
}
