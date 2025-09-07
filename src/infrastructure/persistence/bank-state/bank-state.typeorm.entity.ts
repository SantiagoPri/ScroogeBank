import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('bank_state')
export class BankStateTypeOrmEntity {
  @PrimaryColumn()
  id: number;

  @Column({ type: 'decimal', precision: 15, scale: 2, name: 'total_money' })
  totalMoney: number;
}
