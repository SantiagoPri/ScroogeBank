import { InvalidAmountException } from '../exceptions/invalid-amount.exception';
import { InvalidTransactionTypeException } from '../exceptions/invalid-transaction-type.exception';

export type TransactionType = 'deposit' | 'withdrawal';

export class Transaction {
  readonly id: string;
  readonly accountId: string;
  readonly userId: string;
  readonly type: TransactionType;
  readonly amount: number;
  readonly description: string;
  readonly createdAt: Date;

  constructor(
    id: string,
    accountId: string,
    userId: string,
    type: string,
    amount: number,
    description: string,
    createdAt: Date = new Date(),
  ) {
    if (!accountId) {
      throw new Error('Account ID must be provided');
    }

    if (!userId) {
      throw new Error('User ID must be provided');
    }

    if (amount <= 0) {
      throw new InvalidAmountException(amount);
    }

    if (type !== 'deposit' && type !== 'withdrawal') {
      throw new InvalidTransactionTypeException(type);
    }

    this.id = id;
    this.accountId = accountId;
    this.userId = userId;
    this.type = type as TransactionType;
    this.amount = amount;
    this.description = description;
    this.createdAt = createdAt;
  }

  isDeposit(): boolean {
    return this.type === 'deposit';
  }

  isWithdrawal(): boolean {
    return this.type === 'withdrawal';
  }
}
