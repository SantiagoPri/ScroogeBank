import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { BankStateRepository } from '../../../domain/repositories/bank-state.repository.interface';
import { BankState } from '../../../domain/entities/bank-state.entity';
import { BankStateTypeOrmEntity } from './bank-state.typeorm.entity';
import { BankStateMapper } from './bank-state.mapper';

@Injectable()
export class BankStateRepositoryImpl implements BankStateRepository {
  constructor(
    @InjectRepository(BankStateTypeOrmEntity)
    private readonly bankStateRepository: Repository<BankStateTypeOrmEntity>,
  ) {}

  async findBankState(): Promise<BankState | null> {
    const entity = await this.bankStateRepository.findOne({ where: { id: 1 } });
    return entity ? BankStateMapper.toDomain(entity) : null;
  }

  async incrementMoney(amount: number, manager: EntityManager): Promise<void> {
    await manager.query(
      'UPDATE bank_state SET total_money = total_money + $1 WHERE id = 1',
      [amount],
    );
  }

  async decrementMoney(amount: number, manager: EntityManager): Promise<void> {
    await manager.query(
      'UPDATE bank_state SET total_money = total_money - $1 WHERE id = 1',
      [amount],
    );
  }

  async save(bankState: BankState): Promise<BankState> {
    const entity = BankStateMapper.toTypeOrm(bankState);
    const savedEntity = await this.bankStateRepository.save(entity);
    return BankStateMapper.toDomain(savedEntity);
  }
}
