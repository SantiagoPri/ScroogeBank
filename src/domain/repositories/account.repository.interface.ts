import { Account } from '../entities/account.entity';

export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  findByUserId(userId: string): Promise<Account | null>;
  save(account: Account): Promise<Account>;
  delete(id: string): Promise<void>;
  existsByUserId(userId: string): Promise<boolean>;
}
