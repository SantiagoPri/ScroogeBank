import { Module } from '@nestjs/common';
import { CreateUserUseCase } from './use-cases/create-user.use-case';
import { OpenAccountUseCase } from './use-cases/open-account.use-case';
import { CloseAccountUseCase } from './use-cases/close-account.use-case';
import { ApiKeyGeneratorService } from './services/api-key-generator.service';
import { PersistenceModule } from '../infrastructure/persistence/persistence.module';

@Module({
  imports: [PersistenceModule],
  providers: [
    CreateUserUseCase,
    OpenAccountUseCase,
    CloseAccountUseCase,
    ApiKeyGeneratorService,
  ],
  exports: [
    CreateUserUseCase,
    OpenAccountUseCase,
    CloseAccountUseCase,
    ApiKeyGeneratorService,
    PersistenceModule,
  ],
})
export class ApplicationModule {}
