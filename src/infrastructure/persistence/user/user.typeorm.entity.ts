import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('users')
export class UserTypeOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({
    type: 'enum',
    enum: ['customer', 'bank_operator'],
  })
  role: 'customer' | 'bank_operator';

  @Column({ type: 'varchar', length: 255, unique: true, name: 'api_key' })
  apiKey: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
