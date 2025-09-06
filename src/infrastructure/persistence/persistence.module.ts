import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserTypeOrmEntity } from './user/user.typeorm.entity';
import { UserRepositoryImpl } from './user/user.repository.impl';
import { REPOSITORY_TOKENS } from '../../application/tokens/repository.tokens';

@Module({
  imports: [TypeOrmModule.forFeature([UserTypeOrmEntity])],
  providers: [
    {
      provide: REPOSITORY_TOKENS.USER_REPOSITORY,
      useClass: UserRepositoryImpl,
    },
  ],
  exports: [REPOSITORY_TOKENS.USER_REPOSITORY],
})
export class PersistenceModule {}
