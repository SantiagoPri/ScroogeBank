import { BankState } from '../entities/bank-state.entity';
import { EntityManager } from 'typeorm';

export interface BankStateRepository {
  findBankState(): Promise<BankState | null>;
  incrementMoney(amount: number, manager: EntityManager): Promise<void>;
  decrementMoney(amount: number, manager: EntityManager): Promise<void>;
  save(bankState: BankState): Promise<BankState>;
}
