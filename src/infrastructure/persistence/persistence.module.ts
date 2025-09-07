import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserTypeOrmEntity } from './user/user.typeorm.entity';
import { UserRepositoryImpl } from './user/user.repository.impl';
import { AccountTypeOrmEntity } from './account/account.typeorm.entity';
import { AccountRepositoryImpl } from './account/account.repository.impl';
import { TransactionTypeOrmEntity } from './transaction/transaction.typeorm.entity';
import { TransactionRepositoryImpl } from './transaction/transaction.repository.impl';
import { BankStateTypeOrmEntity } from './bank-state/bank-state.typeorm.entity';
import { BankStateRepositoryImpl } from './bank-state/bank-state.repository.impl';
import { REPOSITORY_TOKENS } from '../../application/tokens/repository.tokens';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserTypeOrmEntity,
      AccountTypeOrmEntity,
      TransactionTypeOrmEntity,
      BankStateTypeOrmEntity,
    ]),
  ],
  providers: [
    {
      provide: REPOSITORY_TOKENS.USER_REPOSITORY,
      useClass: UserRepositoryImpl,
    },
    {
      provide: REPOSITORY_TOKENS.ACCOUNT_REPOSITORY,
      useClass: AccountRepositoryImpl,
    },
    {
      provide: REPOSITORY_TOKENS.TRANSACTION_REPOSITORY,
      useClass: TransactionRepositoryImpl,
    },
    {
      provide: REPOSITORY_TOKENS.BANK_STATE_REPOSITORY,
      useClass: BankStateRepositoryImpl,
    },
  ],
  exports: [
    REPOSITORY_TOKENS.USER_REPOSITORY,
    REPOSITORY_TOKENS.ACCOUNT_REPOSITORY,
    REPOSITORY_TOKENS.TRANSACTION_REPOSITORY,
    REPOSITORY_TOKENS.BANK_STATE_REPOSITORY,
  ],
})
export class PersistenceModule {}
