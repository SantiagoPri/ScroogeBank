import { AccountNotCloseableException } from '../exceptions/account-not-closeable.exception';

export class Account {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly balance: number,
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
}
