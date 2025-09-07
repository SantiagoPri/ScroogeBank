import { AccountNotCloseableException } from '../exceptions/account-not-closeable.exception';
import { InvalidAmountException } from '../exceptions/invalid-amount.exception';
import { InsufficientFundsException } from '../exceptions/insufficient-funds.exception';

export class Account {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public balance: number,
    public readonly createdAt: Date,
  ) {}

  canClose(): boolean {
    return this.balance === 0;
  }

  close(): void {
    if (!this.canClose()) {
      throw new AccountNotCloseableException(this.balance);
    }
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new InvalidAmountException(amount);
    }
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (amount <= 0) {
      throw new InvalidAmountException(amount);
    }
    if (this.balance < amount) {
      throw new InsufficientFundsException(this.id, amount, this.balance);
    }
    this.balance -= amount;
  }
}
