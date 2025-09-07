import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { UserTypeOrmEntity } from '../persistence/user/user.typeorm.entity';
import { AccountTypeOrmEntity } from '../persistence/account/account.typeorm.entity';
import { TransactionTypeOrmEntity } from '../persistence/transaction/transaction.typeorm.entity';
import { BankStateTypeOrmEntity } from '../persistence/bank-state/bank-state.typeorm.entity';

export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  return {
    type: 'postgres',
    host: configService.get<string>('DB_HOST', 'localhost'),
    port: configService.get<number>('DB_PORT', 5432),
    username: configService.get<string>('DB_USER', 'postgres'),
    password: configService.get<string>('DB_PASSWORD', 'postgres'),
    database: configService.get<string>('DB_NAME', 'scrooge_bank'),
    entities: [
      UserTypeOrmEntity,
      AccountTypeOrmEntity,
      TransactionTypeOrmEntity,
      BankStateTypeOrmEntity,
    ],
    synchronize: true,
    logging: true,
  };
};
