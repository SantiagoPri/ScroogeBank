import { User } from '../../../domain/entities/user.entity';
import { UserTypeOrmEntity, UserRole } from './user.typeorm.entity';

export class UserMapper {
  static toDomain(entity: UserTypeOrmEntity): User {
    return new User(
      entity.id,
      entity.email,
      entity.name,
      entity.role as 'customer' | 'bank_operator',
      entity.apiKey,
      entity.createdAt,
    );
  }

  static toTypeOrm(user: User): UserTypeOrmEntity {
    const entity = new UserTypeOrmEntity();
    entity.id = user.id;
    entity.email = user.email;
    entity.name = user.name;
    entity.role = user.role === 'customer' ? UserRole.CUSTOMER : UserRole.BANK_OPERATOR;
    entity.apiKey = user.apiKey;
    entity.createdAt = user.createdAt;
    return entity;
  }
}
