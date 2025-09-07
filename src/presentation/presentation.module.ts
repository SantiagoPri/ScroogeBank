import { Module } from '@nestjs/common';
import { UserController } from './controllers/user.controller';
import { AccountController } from './controllers/account.controller';
import { TransactionsController } from './controllers/transactions.controller';
import { ApplicationModule } from '../application/application.module';
import { UserApiKeyGuard } from './guards/user-api-key.guard';

@Module({
  imports: [ApplicationModule],
  controllers: [UserController, AccountController, TransactionsController],
  providers: [UserApiKeyGuard],
})
export class PresentationModule {}
