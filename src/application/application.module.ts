import { Module } from '@nestjs/common';
import { CreateUserUseCase } from './use-cases/create-user.use-case';
import { OpenAccountUseCase } from './use-cases/open-account.use-case';
import { CloseAccountUseCase } from './use-cases/close-account.use-case';
import { LockAccountUseCase } from './use-cases/lock-account.use-case';
import { UnlockAccountUseCase } from './use-cases/unlock-account.use-case';
import { DepositMoneyUseCase } from './use-cases/deposit-money.use-case';
import { WithdrawMoneyUseCase } from './use-cases/withdraw-money.use-case';
import { GetBankBalanceUseCase } from './use-cases/get-bank-balance.use-case';
import { GetUserProfileUseCase } from './use-cases/get-user-profile.use-case';
import { GetUserTransactionsUseCase } from './use-cases/get-user-transactions.use-case';
import { GetAllTransactionsUseCase } from './use-cases/get-all-transactions.use-case';
import { ApiKeyGeneratorService } from './services/api-key-generator.service';
import { PersistenceModule } from '../infrastructure/persistence/persistence.module';

@Module({
  imports: [PersistenceModule],
  providers: [
    CreateUserUseCase,
    OpenAccountUseCase,
    CloseAccountUseCase,
    LockAccountUseCase,
    UnlockAccountUseCase,
    DepositMoneyUseCase,
    WithdrawMoneyUseCase,
    GetBankBalanceUseCase,
    GetUserProfileUseCase,
    GetUserTransactionsUseCase,
    GetAllTransactionsUseCase,
    ApiKeyGeneratorService,
  ],
  exports: [
    CreateUserUseCase,
    OpenAccountUseCase,
    CloseAccountUseCase,
    LockAccountUseCase,
    UnlockAccountUseCase,
    DepositMoneyUseCase,
    WithdrawMoneyUseCase,
    GetBankBalanceUseCase,
    GetUserProfileUseCase,
    GetUserTransactionsUseCase,
    GetAllTransactionsUseCase,
    ApiKeyGeneratorService,
    PersistenceModule,
  ],
})
export class ApplicationModule {}
