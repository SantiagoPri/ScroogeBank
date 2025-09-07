import { Module } from '@nestjs/common';
import { UserController } from './controllers/user.controller';
import { AccountController } from './controllers/account.controller';
import { TransactionsController } from './controllers/transactions.controller';
import { BankController } from './controllers/bank.controller';
import { ApplicationModule } from '../application/application.module';
import { UserApiKeyGuard } from './guards/user-api-key.guard';
import { BankOperatorGuard } from './guards/bank-operator.guard';

@Module({
  imports: [ApplicationModule],
  controllers: [
    UserController,
    AccountController,
    TransactionsController,
    BankController,
  ],
  providers: [UserApiKeyGuard, BankOperatorGuard],
})
export class PresentationModule {}
