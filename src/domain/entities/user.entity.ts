export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name: string,
    public readonly role: 'customer' | 'bank_operator',
    public readonly apiKey: string,
    public readonly createdAt: Date,
  ) {}
}
