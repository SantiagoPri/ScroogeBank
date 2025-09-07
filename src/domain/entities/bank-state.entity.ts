export class BankState {
  constructor(
    public readonly id: number,
    public totalMoney: number,
  ) {}

  incrementMoney(amount: number): void {
    this.totalMoney += amount;
  }
}
