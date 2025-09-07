import { BankState } from '../../../domain/entities/bank-state.entity';
import { BankStateTypeOrmEntity } from './bank-state.typeorm.entity';

export class BankStateMapper {
  static toDomain(entity: BankStateTypeOrmEntity): BankState {
    return new BankState(entity.id, Number(entity.totalMoney));
  }

  static toTypeOrm(bankState: BankState): BankStateTypeOrmEntity {
    const entity = new BankStateTypeOrmEntity();
    entity.id = bankState.id;
    entity.totalMoney = bankState.totalMoney;
    return entity;
  }
}
