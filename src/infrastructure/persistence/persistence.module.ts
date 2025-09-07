import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserTypeOrmEntity } from './user/user.typeorm.entity';
import { UserRepositoryImpl } from './user/user.repository.impl';
import { AccountTypeOrmEntity } from './account/account.typeorm.entity';
import { AccountRepositoryImpl } from './account/account.repository.impl';
import { REPOSITORY_TOKENS } from '../../application/tokens/repository.tokens';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserTypeOrmEntity, AccountTypeOrmEntity]),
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
  ],
  exports: [
    REPOSITORY_TOKENS.USER_REPOSITORY,
    REPOSITORY_TOKENS.ACCOUNT_REPOSITORY,
  ],
})
export class PersistenceModule {}
